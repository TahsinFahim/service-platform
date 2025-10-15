import Link from "next/link";

export default function Page() {
  return <h1 className="text-gray-900 flex justify-center items-center h-[80vh]">Hello This is Services Website's main page. go to dashboard . <Link className="font-bold text-blue-700 underline" href="/dashboard"> Click Here</Link></h1>
}