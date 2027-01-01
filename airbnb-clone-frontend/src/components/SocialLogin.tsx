import { FaComment, FaGithub, FaFacebook } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { Box, Button, Divider, HStack, Text, VStack } from "@chakra-ui/react";

export default function SocialLogin() {
  return (
    <Box mb={4}>
      <HStack my={8}>
        <Divider />
        <Text textTransform={"uppercase"} color="gray.500" fontSize="xs" as="b">
          Or
        </Text>
        <Divider />
      </HStack>
      <VStack>
        <Button w="100%" leftIcon={<SiGmail />} colorScheme={"pink"}>
          Continue with Gmail
        </Button>
        <Button as="a" href="https://github.com/login/oauth/authorize?client_id=your_client_id=Ov23lieiMwtPBYGy3816" w="100%" leftIcon={<FaGithub />} colorScheme={"gray"}>
          Continue with Github
        </Button>
        <Button w="100%" leftIcon={<FaComment />} colorScheme={"yellow"}>
          Continue with Kakao
        </Button>
        <Button w="100%" leftIcon={<FaFacebook />} colorScheme={"blue"}>
          Continue with Facebook
        </Button>
      </VStack>
    </Box>
  );
}