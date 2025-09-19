import Link from "next/link";
interface HeaderProps {
  text: string;
  button: boolean;
}
export default function Header({ text, button = false }: HeaderProps) {
  return (
    <>
      <div className="flex lg:px-8 justify-between items-center p-4 bg-amber-50">
        <h1 className="font-bold">{text}</h1>
        {button ? (
          <>
            <Link
              href="/addTopic"
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            >
              {" "}
              Add Topic
            </Link>
          </>
        ) : (
          <>
            <Link href={"/"}>Go Back</Link>
          </>
        )}
      </div>
    </>
  );
}
