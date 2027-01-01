import { Avatar, Box, Container, Grid, GridItem, Heading, HStack, Image, Skeleton, Text, VStack, useColorModeValue } from "@chakra-ui/react";
import { FaStar } from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getRoom, getRoomReviews } from "../api";
import type { IReview, IRoomDetail } from "../types";


export default function RoomDetail() {
    const { roomPk } = useParams();
    const headingColor = useColorModeValue("gray.700", "gray.200");

    const { isLoading, data } = useQuery<IRoomDetail>({
        queryKey: [`rooms`, roomPk],
        queryFn: getRoom,
        enabled: Boolean(roomPk),
    });
    const { data: reviewsData, isLoading: isReviewsLoading } = useQuery<IReview[]>({
        queryKey: ["rooms", roomPk, "reviews"],
        queryFn: getRoomReviews,
        enabled: Boolean(roomPk),
    });
    const ownerName =
        data?.owner.name?.trim() ||
        data?.owner.username ||
        "Host";
    console.log(data);
    console.log("Reviews:", reviewsData);

    return (
        <Box 
        pb={40}
        mt={10} 
        px={{
            base:10, lg:40
            }}
        >
            <Skeleton height={"43px"} width={"100%"} maxWidth={"100%"} isLoaded={!isLoading}>
                <Heading color={headingColor}  whiteSpace={"normal"}>{data?.name}</Heading>
            </Skeleton>
            <Grid
                mt={8}
                rounded={"xl"}
                overflow={"hidden"}
                gap={3}
                height={"60vh"}
                templateRows={"1fr 1fr"}
                templateColumns={"repeat(4, 1fr)"}
            >
                {[0, 1, 2, 3, 4].map((idx) => (
                    <GridItem
                    colSpan={idx === 0 ? 2 : 1}
                    rowSpan={idx === 0 ? 2 : 1}
                    overflow={"hidden"}
                    key={idx}
                    >
                        <Skeleton height={"100%"} width={"100%"} isLoaded={!isLoading}>
                            <Image
                                objectFit={"cover"}
                                width={"100%"}
                                height={"100%"}
                                src={`https://picsum.photos/450/350?random=${idx}`}
                            />
                        </Skeleton>
                    </GridItem>
                ))}
            </Grid>
            <HStack width={"40%"} justifyContent={"space-between"} mt={10}>
                <VStack alignItems={"flex-start"}>
                    <Skeleton isLoaded={!isLoading} height={"30px"}>
                        <Heading color={headingColor} fontSize={"2xl"}>
                        House hosted by {ownerName}
                        </Heading>
                    </Skeleton>
                    <Skeleton isLoaded={!isLoading} height={"30px"}>
                        <HStack justifyContent={"flex-start"} w="100%">
                        <Text>
                            {data?.toilet} toliet{data?.toilet === 1 ? "" : "s"}
                        </Text>
                        <Text>∙</Text>
                        <Text>
                            {data?.rooms} room{data?.rooms === 1 ? "" : "s"}
                        </Text>
                        </HStack>
                    </Skeleton>
                </VStack>
                <Avatar name={ownerName} size={"lg"} src={data?.owner.avatar} />
            </HStack>
            <Box mt={10}>
                <Heading color={headingColor} mb={4} fontSize={"2xl"}>
                <HStack>
                    <FaStar /> <Text>{data?.rating}</Text>
                    <Text>∙</Text>
                    <Text>
                    {reviewsData?.length} review{reviewsData?.length === 1 ? "" : "s"}
                    </Text>
                </HStack>
                </Heading>
                <Container mt={10} maxW={"container.lg"} marginX={"none"}>
                    <Grid gap={5} templateColumns={"1fr 1fr"}>
                        {reviewsData?.map((review, index) => (
                            <VStack alignItems={"flex-start"} key={index}>
                                <HStack>
                                    <Avatar
                                        name={review.user.name?.trim() ||
                                            review.user.username ||
                                            "User"
                                        }
                                        src={review.user.avatar}
                                        size="md"
                                    />
                                    <VStack spacing={0} alignItems={"flex-start"}>
                                        <Heading color={headingColor} fontSize={"lg"}>{review.user.name}</Heading>
                                        <HStack spacing={1}>
                                            <FaStar size={16} /> 
                                            <Text>{review.rating}</Text>
                                        </HStack>
                                    </VStack>
                                </HStack>
                                <Text>{review.payload}</Text>
                            </VStack>
                        ))}
                    </Grid>
                </Container>
            </Box>
        </Box>
    );
}