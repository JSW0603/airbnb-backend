import { FaRegHeart, FaStar } from "react-icons/fa";
import { Box, Button, Grid, HStack, Image, Text, useColorModeValue, VStack,} from "@chakra-ui/react";
import { Link } from "react-router-dom";

interface IRoomProps {
    imgUrl: string;
    name: string;
    rating: number | string;
    city: string;
    country: string;
    price: number;
    pk: number;
}


export default function Room({
    pk,
    imgUrl,
    name,
    rating,
    city,
    country,
    price,
}: IRoomProps) {
  const gray = useColorModeValue("gray.600", "gray.300");
  return (
    <Link to={`/rooms/${pk}`}>
      <VStack alignItems={"flex-start"}>
        <Box position="relative" overflow={"hidden"} mb={4} rounded="2xl" w="100%">
          <Image
            w="100%"
            h="320px"
            objectFit="cover"
            src={imgUrl}
          />
          <Button
            variant={"unstyled"}
            position="absolute"
            top={0}
            right={0}
            color="white"
          >
            <FaRegHeart size="20px" />
          </Button>
        </Box>
        <Box>
          <Grid gap={2} templateColumns={"6fr 1fr"}>
            <Text display={"block"} as="b" noOfLines={1} fontSize="md">
              {name}
            </Text>
            <HStack spacing={1} alignItems="center">
              <FaStar size={12} />
              <Text fontSize={"sm"}>{rating === "No Reviews" ? 0 : rating}</Text>
            </HStack>
          </Grid>
          <Text fontSize={"sm"} color={gray}>
            {city}, {country}
          </Text>
        </Box>
        <Text fontSize={"sm"} color={gray}>
          <Text as="b">${price}</Text> / night
        </Text>
      </VStack>
    </Link>
  );
}