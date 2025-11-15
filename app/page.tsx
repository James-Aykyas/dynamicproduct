import Image from "next/image";
import FetchData from "./Product";
import Screen from "./Screen";
import Navbar from "./Navbar";

export default function Home() {
  return (
    <>
      <Navbar />
      <Screen />
      <FetchData />
    </>);
}
