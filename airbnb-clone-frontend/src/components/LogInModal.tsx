import { Box, Button, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, 
    ModalBody, Input, InputGroup, InputLeftElement, VStack } from "@chakra-ui/react";
import { CiUser } from "react-icons/ci";
import { MdOutlinePassword } from "react-icons/md";
import SocialLogin from "./SocialLogin";

interface LogInModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function LogInModal({ isOpen, onClose }: LogInModalProps) {
    return (
        <Modal onClose={onClose} isOpen={isOpen}>
        <ModalOverlay />
            <ModalContent>
                <ModalHeader>Log in</ModalHeader>
                <ModalCloseButton />
                <ModalBody>
                    <VStack>
                        <InputGroup size={"md"}>
                            <InputLeftElement children={
                                <Box color="gray.500">
                                    <CiUser />
                                </Box>
                            } 
                        />
                        <Input variant={"filled"} placeholder="Username" />
                        </InputGroup>
                        <InputGroup>
                            <InputLeftElement children={
                                <Box color="gray.500">
                                    <MdOutlinePassword />
                                </Box>
                            } />
                            <Input variant={"filled"} placeholder="Password" type="password" />
                        </InputGroup>
                    </VStack>
                    <Button mt={4} colorScheme={"red"} width={"100%"}>
                        Log in
                    </Button>
                    <SocialLogin />
                </ModalBody>
            </ModalContent>
        </Modal>   
    );
}