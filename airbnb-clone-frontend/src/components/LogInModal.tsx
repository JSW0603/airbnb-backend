import { Box, Button, Modal, ModalOverlay, ModalContent, ModalHeader, ModalCloseButton, 
    ModalBody, Input, InputGroup, InputLeftElement, VStack, useToast } from "@chakra-ui/react";
import { CiUser } from "react-icons/ci";
import { MdOutlinePassword } from "react-icons/md";
import SocialLogin from "./SocialLogin";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { LogIn } from "../api";

interface LogInModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function LogInModal({ isOpen, onClose }: LogInModalProps) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const queryClient = useQueryClient();
    const toast = useToast();

    const mutation = useMutation({
        mutationFn: () => LogIn(username, password),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["me"],
            });

            toast({
                title: "Welcome back!",
                status: "success",
                duration: 3000,
            });

            onClose();
        },

        onError: () => {
            toast({
                title: "Login failed",
                description: "Check your username and password.",
                status: "error",
                position: "bottom-right",
                duration: 3000,
            });
        },
    });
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
                        <Input variant={"filled"} placeholder="Username" value={username} onChange={(event) => setUsername(event.target.value)}/>
                        </InputGroup>
                        <InputGroup>
                            <InputLeftElement children={
                                <Box color="gray.500">
                                    <MdOutlinePassword />
                                </Box>
                            } />
                            <Input variant={"filled"} placeholder="Password" type="password" value={password} onChange={(event) => setPassword(event.target.value)}/>
                        </InputGroup>
                    </VStack>
                    <Button type="submit" mt={4} colorScheme={"red"} width={"100%"} isLoading={mutation.isPending} onClick={() => mutation.mutate()}>
                        Log in
                    </Button>
                    <SocialLogin />
                </ModalBody>
            </ModalContent>
        </Modal>   
    );
}