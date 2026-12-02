import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex  flex-1 items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-3xl font-bold text-gray-800">
          Todo Application
        </h1>
        <div className="mb-6 flex gap-2">
          <input
            type="text"
            placeholder="Enter a task..."
            className="flex-1 rounded-lg text-gray-600 border border-gray-300 px-4 py-2 outline-none focus:border-blue-500 "
          />
          <button className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700">
            Add
          </button>
        </div>

        <ul className="space-y-3">
          <li className="flex items-center  justify-between rounded-lg border p-3">
            <span className="text-gray-600">Learn Next.js</span>
            <button className="text-red-500 hover:text-red-700">Delete</button>
          </li>

          <li className="flex items-center justify-between rounded-lg border p-3">
            <span className="text-gray-600">Learn TypeScript</span>
            <button className="text-red-500 hover:text-red-700">Delete</button>
          </li>
        </ul>
      </div>
    </main>
  );
}
