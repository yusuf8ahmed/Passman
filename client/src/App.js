import React, { useState, useEffect, useRef } from "react";

import { useWeb3React } from "@web3-react/core";
import { UnsupportedChainIdError } from '@web3-react/core'
import { InjectedConnector } from "@web3-react/injected-connector";
import { Contract } from '@ethersproject/contracts'
import { formatEther } from '@ethersproject/units'


import ProtectorContract from "./contracts/Protector.json";

import { Box, Text, Button, Flex, Center, Input } from "@chakra-ui/react"
import { Stack, HStack, VStack, Spacer, StackDivider, IconButton } from '@chakra-ui/react'
import { useDisclosure, Drawer, DrawerOverlay, DrawerContent, DrawerCloseButton, DrawerHeader, DrawerBody,DrawerFooter } from '@chakra-ui/react'
import { OrderedList, ListItem} from '@chakra-ui/react'
import { Table, Thead, Tbody, Tr, Th, Td, } from '@chakra-ui/react'
import { CloseIcon } from '@chakra-ui/icons'
import { useMediaQuery } from '@chakra-ui/react'
import { useClipboard } from '@chakra-ui/react'

import aes from 'crypto-js/aes';
import utf8 from 'crypto-js/enc-utf8';

import Dashboard from './components/Dashboard';
import OpenVault from './components/OpenVault';
import NewVault from './components/NewVault';

const injected = new InjectedConnector({
  supportedChainIds: [4, 1337],
});

const App = () => {
  const context = useWeb3React()
  const {chainId, account, activate, active, deactivate, library, error } = context

  const [contract, setContract] = useState(null)
  const [db, setDb] = useState({})

  const [balance, setBalance] = useState(false)
  const [network, setNetwork] = useState(false)
  const [UnsupportedChainId, setUnsupportedChainId] = useState(false)

  const [newuser, setUser] = useState(false)
  const [dashboard, setDashboard] = useState(false)
  const [loginerror, setLoginError] = useState(false)

  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [vpass, setVPass] = useState('')
   
  const handleName = (event) => setName(event.target.value)
  const handlePass = (event) => setPassword(event.target.value)
  const handleVPass = (event) => setVPass(event.target.value)

  const { isOpen, onOpen, onClose } = useDisclosure()
  const btnRef = useRef()

  const [isMobile] = useMediaQuery('(max-width: 768px)')

  const [copyValue, setCopyValue] = useState("")
  const { onCopy } = useClipboard(copyValue)

  useEffect(() => {
    if (!!library) {

      const networkId = chainId
      const deployedNetwork = ProtectorContract.networks[networkId];
      const signer = library.getSigner();
      console.log(chainId, networkId, deployedNetwork && deployedNetwork.address)
      const instance = new Contract(
        deployedNetwork && deployedNetwork.address,
        ProtectorContract.abi,
        signer
      );

      setContract(instance)

      instance.returnDb().then((dbStr) => {
        if (dbStr === '') {
          setUser(true)
        } else {
          setUser(false)
        } 
        console.log(newuser, "rrr")
      })
    }
  }, [account, library, chainId])
  
  useEffect(()=> {
      if (!!account && !!library) {
        let stale = false

        library
          .getBalance(account)
          .then((balance) => {
            if (!stale) {
              setBalance(balance)
            }
          })
          .catch(() => {
            if (!stale) {
              setBalance(null)
            }
          })

        return () => {
          stale = true
          setBalance(undefined)
        }
      }
  }, [account, library, chainId])

  useEffect(()=> {
    if (!!chainId && !!library) {
      let stale = false

      library
        .getNetwork(chainId)
        .then((id) => {
          if (!stale) {
            setNetwork(chainId)
          }
        })
        .catch(() => {
          if (!stale) {
            setNetwork(null)
          }
        })

      return () => {
        stale = true
        setNetwork(undefined)
      }
    }
  }, [chainId, library])

  const handleConnnection = (e) => {
    e.preventDefault();
    console.log(active)
    try {
      if (active) {
        deactivate();
        setContract(null)
        setDb({});
        setBalance(false)
        setUser(false)
        setDashboard(false)
        setName('')
        setPassword('')
        setVPass('')
      } else {
        activate(injected, console.error, true).catch(err => {
          if (err instanceof UnsupportedChainIdError) {
            console.log(err)
            setUnsupportedChainId(true)
          }        
        }) 
      }       
    } catch (error) {
      console.error(error);
    }
  };

  const encrypt = (message, key) => {
    return aes.encrypt(message, key).toString();
  }

  const decrypt = (ciphertext, key) => {
    try {
      let decryptBytes = aes.decrypt(ciphertext.toString(), key)
      return decryptBytes.toString(utf8)
    } 
    catch(e){
      setUser(false)
      setDashboard(false)
      setLoginError("Error while decrypting, prrly wrong password")
    } 
  }  

  const grabdb = async () => {
    let dbStr = await contract.returnDb();
    if (dbStr === '') {
      console.log("db is empty")
      setDb({})
    } else {
      let db_decrypted = JSON.parse(decrypt(dbStr, vpass))
      console.log(`db decrypted is ${JSON.stringify(db_decrypted)}`)
      setDb(db_decrypted)
    }  
  }

  const pushdb = async () => {
    db[name] = password
    console.log(`add ${name}, ${password} to ${db}`)
    let dbtosend = encrypt(JSON.stringify(db), vpass)
    console.log("db to eth", dbtosend)
    let tx = await contract.editdb(dbtosend);
    await tx.wait();
  }

  const deletePair = async (key) => {
    delete db[key]
    console.log(`delete ${key} in ${db}`)
    let dbtosend = encrypt(JSON.stringify(db), vpass)
    console.log(`db to eth - ${dbtosend}`)
    let tx = await contract.editdb(dbtosend);
    await tx.wait();
  }

  const startEvent = () => {
    contract.on("Update", async () => {
      console.log("Event Update db")
      await grabdb()
    });
  } 

  const openVault = async () => {
    setDashboard(true);
    startEvent(); 
    await grabdb();
  }

  const copy = (key) => {
    setCopyValue(db[key])
    onCopy()
  }

  return (
    <>
    <Box h="100vh" w="100vw">
      <Flex
        justify="space-between"
        align="center"
        w="100vw"
        h="10vh"
        px={4}
        pt={2}
        as="nav"
      >
        <Text fontSize="lg" fontWeight="bold" color="blue.200">
          Protector
        </Text>

        <Spacer />
        <Box>
          <HStack spacing='2%'>
            {isMobile 
              ? null
              : <>
                
                    <Box>
                      {balance === null 
                        ? 'Error' 
                        : balance 
                          ? <Text fontSize="md" color="blue.200"> Ξ{formatEther(balance).substring(0, 6)} </Text>
                          : ''
                      }
                    </Box>
                    <Box>
                        {account === null
                          ? '-'
                          : account
                            ? <Text fontSize="md"  color="blue.200"> {
                              `${account.substring(0, 6)}...${account.substring(account.length - 4)}`} 
                            </Text>  
                            : ''
                        }           
                    </Box>
              
            </>
            }  
            <Button onClick={handleConnnection} backgroundColor="blue.200">
              <Text fontSize="md">
                {active ? "Disconnect": "Connect" }
              </Text>
            </Button>  
          </HStack>
        </Box>      
      </Flex>
      <Center h="90vh" w="100vw">
            { UnsupportedChainId && <>
              <Text> To test protector you must be on rinkeby (chain 4) or local testnet (chain 1337) </Text>
            </>
            }
            { ( contract != null && active && !UnsupportedChainId ) &&
              <VStack spacing={4} align='stretch' divider={<StackDivider borderColor='gray.200' />} >
                { newuser 
                  ? <>
                    <NewVault vpass={vpass} handleVPass={handleVPass} setUser={setUser}/>
                  </>
                  : dashboard
                    ? null
                    : <>
                    <OpenVault loginerror={loginerror} vpass={vpass} handleVPass={handleVPass} openVault={openVault} />
                    </>
                }
                { dashboard  &&
                  <>
                    <Dashboard name={name} handleName={handleName} password={password} handlePass={handlePass} pushdb={pushdb} db={db} deletePair={deletePair} copy={copy} />
                  </>                  
                }
            </VStack>
            }    
      </Center>
      <Box pos="absolute" bottom="0" right="0" m={3}>
        <Button ref={btnRef} colorScheme='teal' onClick={onOpen} backgroundColor="teal.300">
          Docs
        </Button> 
      </Box>
      <Drawer
        isOpen={isOpen}
        placement='right'
        onClose={onClose}
        finalFocusRef={btnRef}
      >
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerHeader>Docs on Protector</DrawerHeader>

          <DrawerBody>
            <Box mb={5}>
              <Text fontSize="lg" fontWeight="bold">
                Steps to startup
              </Text>
              <OrderedList>
                <ListItem>Click Connect to network (in metamask connect to rinkeby(id:4) for production and to localhost:8545(id:1337))</ListItem>
                <ListItem>If you are a new user, Create a password and click 'Create Vault' then open it, if you are a returning user put in the vault password and click 'Open Vault'</ListItem>
                <ListItem>bada bing bada boom ur in</ListItem>
                <ListItem>Now you can view your vault and add/delete passwords</ListItem>
              </OrderedList>
            </Box>
            <Box>
              <Text fontSize="lg" fontWeight="bold">
                Project Information
              </Text>
              <Text fontSize="md">
                Protector can be explained very simply as 'KeepassXC on the blockchain'. Anyways this is a just a learning opportunity, just dipping my feet in a little test the waters. Also just so people know ethereum 
                really shouldn't be used this way, even thought a decentralized encrypted password manager is very interesting from the security standpoint the ethereum network shouldn't be big database. This project could be 
                interesting if it was deployed on arweave, but with 10$ per GB and with all data being permanent idk. Also before i leave you just want to point out some interest things i found out, reading the ethereum blockchain 
                cost nothing and functions that modify the ethereum blockchain cannot have return statements at the bottom, you have to emit an event which is kinda odd as they could have just abstracted that and let people to use 
                return statements. Anyway i am done rambling bye bye
              </Text>
            </Box>
          </DrawerBody>
          <DrawerFooter>
            Made by Yusuf :)
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </Box>
    </>
  );
};

export default App;