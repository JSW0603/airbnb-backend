import { Box, Button, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, 
    ModalBody, Input, InputGroup, InputLeftElement, VStack } from "@chakra-ui/react";
import { GoNote } from "react-icons/go";
import { CiUser } from "react-icons/ci";
import { MdOutlineEmail, MdOutlinePassword } from "react-icons/md";

interface SignUpModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SignUpModal({ isOpen, onClose }: SignUpModalProps) {
    return (
        <Modal onClose={onClose} isOpen={isOpen}>
            <ModalOverlay />
            <ModalContent>
                <ModalHeader>Sign up</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <VStack>
                        <InputGroup>
                            <InputLeftElement 
                            children={
                                <Box color="gray.500">
                                    <GoNote />
                                </Box>
                            } 
                            />
                            <Input variant={"filled"} placeholder="Name" />
                        </InputGroup>
                        <InputGroup>
                            <InputLeftElement 
                            children={
                                <Box color="gray.500">
                                    <MdOutlineEmail />
                                </Box>
                            } 
                            />
                            <Input variant={"filled"} placeholder="Email" />
                        </InputGroup>
                        <InputGroup>
                            <InputLeftElement 
                            children={
                                <Box color="gray.500">
                                    <CiUser />
                                </Box>
                            } />
                            <Input variant={"filled"} placeholder="Username" />
                        </InputGroup>
                        <InputGroup>
                            <InputLeftElement 
                            children={
                                <Box color="gray.500">
                                    <MdOutlinePassword />
                                </Box>
                            } 
                            />
                            <Input variant={"filled"} placeholder="Password" type="password" />
                        </InputGroup>
                    </VStack>
                    <Button mt={4} colorScheme={"red"} width={"100%"}>
                        Sign up
                    </Button>
                </ModalBody>
            </ModalContent>
        </Modal>   
    )
};