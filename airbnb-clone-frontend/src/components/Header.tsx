import { Link } from "react-router-dom";
import { SiAirbnb } from "react-icons/si";
import { CiDark, CiSun } from "react-icons/ci";
import { Box, Button, HStack, IconButton, Stack, useColorMode, useColorModeValue, useDisclosure} from "@chakra-ui/react";
import LogInModal from "./LogInModal";
import SignUpModal from "./SingUpModal";


export default function Header() {
    const { toggleColorMode } = useColorMode();
    const Icon = useColorModeValue (<CiDark />, <CiSun />);
    const { isOpen: isLogInOpen, onOpen: onLogInOpen, onClose: onLogInClose } = useDisclosure();
    const { isOpen: isSignUpOpen, onOpen: onSignUpOpen, onClose: onSignUpClose } = useDisclosure();
    return (
        <Stack justifyContent={"space-between"} alignItems="center" px={10} py={5} direction={{ sm: "column", md: "row",}} spacing={{ sm: 4, md: 0}} borderBottomWidth={1}>
            <Box color ={"red.500"} fontSize={"2xl"} fontWeight={"bold"}>
                <Link to={"/"}>
                    <SiAirbnb size={"48"} />
                </Link>
            </Box>
            <HStack spacing={2}>
                <IconButton onClick={toggleColorMode} variant={"ghost"} aria-label={"Toggle dark mode"} icon={Icon} />
                <Button onClick={onLogInOpen}>Log in</Button>
                <Button onClick={onSignUpOpen} colorScheme={"red"}>Sign up</Button>
            </HStack>
            <LogInModal isOpen={isLogInOpen} onClose={onLogInClose} />
            <SignUpModal isOpen={isSignUpOpen} onClose={onSignUpClose} />
        </Stack>
    );
}
