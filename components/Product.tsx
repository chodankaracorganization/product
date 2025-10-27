import Image from "next/image";

function Product() {
  return (
    <div className="flex flex-col gap-2 p-2">
      <Image src="/Headphones.png" alt="" width={500} height={500} />
      <h1 className="font-bold">Headphones | High Base Clear Sound</h1>
      <p>
        The flagship-level battery life for the all-new OnePlus Nord Buds 2r
        delivers up to 38 hrs of non-stop music on a single charge.
      </p>
      <p>$12</p>
      <button className="bg-gray-300 p-2 rounded-sm w-fit border border-gray-400">Buy Now</button>
    </div>
  );
}

export default Product;
