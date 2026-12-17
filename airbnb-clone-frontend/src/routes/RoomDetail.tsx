import {Box, Grid, GridItem, Heading, Image, Skeleton, useColorModeValue} from "@chakra-ui/react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getRoom } from "../api";
import type { IRoomDetail } from "../types";


export default function RoomDetail() {
    const { roomPk } = useParams();
    const headingColor = useColorModeValue("gray.700", "gray.200");

    const { isLoading, data } = useQuery<IRoomDetail>({
        queryKey: [`rooms`, roomPk],
        queryFn: getRoom,
        enabled: Boolean(roomPk),
    });
    console.log(data);

    return (
        <Box 
        mt={10} 
        px={{
            base:10, lg:40
            }}
        >
            <Skeleton height={"43px"} width={"30%"} isLoaded={!isLoading}>
                <Heading color={headingColor}>{data?.name}</Heading>
            </Skeleton>
            <Grid
                mt={8}
                rounded={"xl"}
                overflow={"hidden"}
                gap={3}
                height={"60vh"}
                templateRows={"1fr 1fr)"}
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
        </Box>
    );
}