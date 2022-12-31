import React from 'react'

import { Box, Text, Button, Flex, Center, Input } from "@chakra-ui/react"
import { Stack, HStack, VStack, Spacer, StackDivider, IconButton } from '@chakra-ui/react'
import { useDisclosure, Drawer, DrawerOverlay, DrawerContent, DrawerCloseButton, DrawerHeader, DrawerBody,DrawerFooter } from '@chakra-ui/react'
import { OrderedList, ListItem} from '@chakra-ui/react'
import { Table, Thead, Tbody, Tr, Th, Td, } from '@chakra-ui/react'
import { CloseIcon, CopyIcon } from '@chakra-ui/icons'


export default function Dashboard({name, handleName, password, handlePass, pushdb, db, deletePair, copy}) {
    return (
        <>
            <Box>
                <Text>New Pair</Text>
                <Flex>
                    <Input variant='outline' placeholder='Name' value={name} onChange={handleName} />    
                    <Input variant='outline' placeholder='Password' value={password} onChange={handlePass} />  
                    <Button onClick={async () => {
                        await pushdb()
                    }}>
                    <Text>Send</Text>
                    </Button>      
                </Flex>                       
            </Box>
            <Box>
                <Table variant='simple' style={{ paddingLeft: "15px", paddingRight: "2px"}}>
                    <Thead>
                        <Tr>
                            <Th>Name</Th>
                            <Th>Password</Th>
                            <Th>Delete</Th>
                            <Th>Copy</Th>
                        </Tr>
                    </Thead>
                    <Tbody>
                        {
                        Object.keys(db).map(key => {
                            return (
                            <Tr key={key}>
                                <Td><Text>{key}</Text></Td>
                                <Td><Text>{db[key]}</Text></Td>
                                <Td> 
                                <IconButton
                                    colorScheme='red'
                                    aria-label='delete pair'
                                    icon={<CloseIcon />}
                                    onClick={async () => {await deletePair(key)}}
                                />
                                </Td>
                                <Td> 
                                <IconButton
                                    colorScheme='blue'
                                    aria-label='copy password'
                                    icon={<CopyIcon />}
                                    onClick={async () => {await copy(key)}}
                                />
                                </Td>
                            </Tr>
                            );
                        })
                        } 
                    </Tbody> 
                </Table>
            </Box> 
        </> 
    )
}
