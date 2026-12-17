import { Grid, Text } from "@chakra-ui/react";
import Room from "../components/Room";
import { useQuery } from "@tanstack/react-query";
import { getRooms } from "../api";
import RoomSkeleton from "../components/RoomSkeleton";
import type { IRoomList } from "../types";

export default function Home() {
    const { isLoading, isError, data, error } = useQuery<IRoomList[]>({queryKey: ["rooms"], queryFn: getRooms,});
    return (
    <Grid
      mt={12}
      px={{ base: 5, sm: 8, md: 10, lg: 14, xl: 16 }}
      pb={12}
      columnGap={6}
      rowGap={10}
      templateColumns={{
        base: "1fr",
        sm: "repeat(2, 1fr)",
        lg: "repeat(3, 1fr)",
        "2xl": "repeat(4, 1fr)",
      }}
    >
    {isLoading ? (
      <>
        <RoomSkeleton />
        <RoomSkeleton />
        <RoomSkeleton />
        <RoomSkeleton />
        <RoomSkeleton />
        <RoomSkeleton />
        <RoomSkeleton />
        <RoomSkeleton />
        <RoomSkeleton />
        <RoomSkeleton />
        <RoomSkeleton />
      </>
    ) : null}
    {isError && <Text>Error: {error.message}</Text>}
    {data?.map((room) => (
      <Room
        key ={room.pk}
        pk={room.pk}
        imgUrl={`https://picsum.photos/450/350?random=${room.pk}`}
        name={room.name}
        rating={room.rating}
        city={room.city}
        country={room.country}
        price={room.price}
      />
    ))}
    </Grid>
  );
}