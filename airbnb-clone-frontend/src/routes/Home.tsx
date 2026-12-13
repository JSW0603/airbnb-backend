import { Grid, Text } from "@chakra-ui/react";
import Room from "../components/Room";
import { useQuery } from "@tanstack/react-query";
import { getRooms } from "../api";
import RoomSkeleton from "../components/RoomSkeleton";

interface IPhoto {
    pk: string;
    file: string;
    description: string;
}

interface IRoom {
    pk: number;
    name: string;
    country: string;
    city: string;
    price: number;
    rating: number;
    photos: IPhoto[];
}

export default function Home() {
    const { isLoading, isError, data, error } = useQuery<IRoom[]>({queryKey: ["rooms"],queryFn: getRooms,});
    return (
    <Grid
      mt={10}
      px={{ base: 20, lg: 40, }}
      columnGap={4}
      rowGap={8}
      templateColumns={{
        sm: "1fr",
        md: "1fr 1fr",
        lg: "repeat(3, 1fr)",
        xl: "repeat(4, 1fr)",
        "2xl": "repeat(5, 1fr)",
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
    {data?.map((room, idx) => (
      <Room
        imgUrl={`https://picsum.photos/450/${450 + idx}`}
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