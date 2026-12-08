import CartClient from "@/components/store/CartClient";

export const metadata = { title: "Shopping Bag" };

export default function CartPage() {
  return (
    <div className="container-x py-10 sm:py-14">
      <h1 className="mb-8 font-display text-4xl text-[#2f3135] sm:text-5xl">Your cart</h1>
      <CartClient />
    </div>
  );
}
