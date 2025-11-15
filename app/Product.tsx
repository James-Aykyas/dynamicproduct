'use client'

import { useState, useEffect } from 'react'
import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { FaArrowRight, FaSun, FaMoon } from "react-icons/fa"

interface productData {
  _id: number | string;
  image: string;
  title: string;
  price: number;
  category: string;
  previousPrice: string;
}

export default function ProductList() {
  const [products, setProducts] = useState<productData[]>([])
  const [loading, setLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("https://jsonserver.reactbd.com/phone")
        const data = await res.json()
        setProducts(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Determine text color
  const textColor = darkMode ? 'text-white' : 'text-black'

  return (
    <div className={darkMode ? 'bg-black min-h-screen' : 'bg-white min-h-screen'}>
      {/* Theme Toggle */}
      <div className="flex justify-end p-5">
        <button onClick={() => setDarkMode(!darkMode)} className="text-xl">
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>

      {/* Loader */}
      {loading ? (
        <div className="flex justify-center items-center mt-20">
          <span className="animate-spin h-12 w-12 border-4 border-blue-500 border-t-transparent rounded-full"></span>
        </div>
      ) : (
        <div className="flex flex-wrap justify-center items-center gap-10 p-5">
          {products.map((product: productData) => (
            <Link href={`/products/${product._id}`} key={product._id}>
              <Card className="shadow-2xl w-64 transition-transform hover:scale-105 bg-transparent">
                <CardHeader>
                  <Image
                    src={product?.image}
                    alt={product.title}
                    width={300}
                    height={200}
                    className="rounded"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAoMBgN/Bu+UAAAAASUVORK5CYII="
                  />
                </CardHeader>

                <CardTitle className={`ml-5 mt-2 ${textColor}`}>
                  {product?.title}
                </CardTitle>

                <CardFooter className={`font-bold mt-4 justify-between ${textColor}`}>
                  ${product?.price} <del className={textColor}>${product.previousPrice}</del>
                </CardFooter>

                <CardFooter className={`flex justify-between ${textColor}`}>
                  <span className="font-medium">Add to cart</span>
                  <span className="flex font-bold">
                    More Info <FaArrowRight className="text-blue-600 mt-1 ml-1" />
                  </span>
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
