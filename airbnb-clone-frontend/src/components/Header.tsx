import { Link } from "react-router-dom";
import { SiAirbnb } from "react-icons/si";
import { CiDark, CiSun } from "react-icons/ci";
import { Avatar, Box, Button, HStack, IconButton, Menu, MenuButton, MenuItem, MenuList, Stack, useColorMode, useColorModeValue, useDisclosure, useToast} from "@chakra-ui/react";
import LogInModal from "./LogInModal";
import SignUpModal from "./SingUpModal";
import useUser from "../lib/useUser";
import { LogOut } from "../api";
import { useQueryClient } from "@tanstack/react-query";


export default function Header() {
    const { userLoading, user, isLoggedIn } = useUser();
    const { toggleColorMode } = useColorMode();
    const Icon = useColorModeValue (<CiDark />, <CiSun />);
    const { isOpen: isLogInOpen, onOpen: onLogInOpen, onClose: onLogInClose } = useDisclosure();
    const { isOpen: isSignUpOpen, onOpen: onSignUpOpen, onClose: onSignUpClose } = useDisclosure();
    const toast = useToast();
    const queryClient = useQueryClient();
    const onLogOut = async () => {
        try {
            await LogOut();

            await queryClient.invalidateQueries({
                queryKey: ["me"]
            })
            toast({
            title: "Done",
            description: "You have been logged out.",
            status: "success",
            position: "bottom-right",
            duration: 3000,
            });
        }   catch (error) {
            console.error("Logout error:", error);

            toast({
                title: "Logout failed",
                description: "Please try again.",
                status: "error",
                position: "bottom-right",
                duration: 3000,
            });
        }
    };
    return (
        <Stack justifyContent={"space-between"} alignItems="center" px={10} py={5} direction={{ sm: "column", md: "row",}} spacing={{ sm: 4, md: 0}} borderBottomWidth={1}>
            <Box color ={"red.500"} fontSize={"2xl"} fontWeight={"bold"}>
                <Link to={"/"}>
                    <SiAirbnb size={"48"} />
                </Link>
            </Box>
            <HStack spacing={2}>
                {!userLoading ? (
                    !isLoggedIn ? (
                        <>
                            <IconButton onClick={toggleColorMode} variant={"ghost"} aria-label={"Toggle dark mode"} icon={Icon} />
                            <Button onClick={onLogInOpen}>Log in</Button>
                            <Button onClick={onSignUpOpen} colorScheme={"red"}>Sign up</Button>
                        </>
                    ) : (
                        <Menu>
                            <MenuButton>
                                <Avatar name={user?.name} src={user?.avatar} size={"md"} />
                            </MenuButton>
                            <MenuList>
                                <MenuItem onClick={onLogOut}>Log out</MenuItem>
                            </MenuList>
                        </Menu>
                    )
                ) : null}                
            </HStack>
            <LogInModal isOpen={isLogInOpen} onClose={onLogInClose} />
            <SignUpModal isOpen={isSignUpOpen} onClose={onSignUpClose} />
        </Stack>
    );
}
