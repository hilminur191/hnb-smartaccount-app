export default function Footer() {
  return (
    <footer className="bg-gray-100 py-4 mt-12">
      <div className="container mx-auto px-6 flex flex-col sm:flex-row justify-between items-center text-gray-600">
        <p>
          &copy; {new Date().getFullYear()} HNB SmartAccount. All rights
          reserved.
        </p>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <a href="#" className="hover:text-sky-600">
            Kebijakan Privasi
          </a>
          <a href="#" className="hover:text-sky-600">
            Syarat & Ketentuan
          </a>
        </div>
      </div>
    </footer>
  );
}
