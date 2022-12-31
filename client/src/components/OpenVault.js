import React from 'react'

import { Box, Text, Button, Flex, Center, Input } from "@chakra-ui/react"
import { Stack, HStack, VStack, Spacer, StackDivider, IconButton } from '@chakra-ui/react'
import { useDisclosure, Drawer, DrawerOverlay, DrawerContent, DrawerCloseButton, DrawerHeader, DrawerBody,DrawerFooter } from '@chakra-ui/react'
import { OrderedList, ListItem} from '@chakra-ui/react'
import { Table, Thead, Tbody, Tr, Th, Td, } from '@chakra-ui/react'
import { CloseIcon } from '@chakra-ui/icons'

export default function OpenVault({loginerror, vpass, handleVPass, openVault}) {
    return (
        <>
            <Box>
                <Flex>
                    <VStack>
                    <Box>
                        { loginerror
                            ? <Text>{loginerror}</Text>
                            : null
                        }                              
                    </Box>
                    <Box>
                        <Flex flexDirection="column">
                        <Input variant='outline' placeholder='Vault Password' value={vpass} onChange={handleVPass} /> 
                        <Button colorScheme='teal' onClick={async () => { await openVault()}}>Open Vault</Button>
                        </Flex>
                    </Box>
                    </VStack>
                </Flex>                            
            </Box>
        </>
    )
}
