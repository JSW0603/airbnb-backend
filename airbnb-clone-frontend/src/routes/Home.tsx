import { Box, Grid, HStack, Skeleton, SkeletonText } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import Room from "../components/Room";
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
    const [isLoading, setIsLoading] = useState(true);
    const [rooms, setRooms] = useState<IRoom[]>([]);
    const fetchRooms = async () => {
        const response = await fetch("/api/rooms");
        const json = await response.json();
        setRooms(json);
        setIsLoading(false);
    };
    useEffect(() => {
        fetchRooms();
    }, []);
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
    {rooms.map((room) => (
      <Room
        imgUrl={room.photos[0]?.file}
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