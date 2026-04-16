export default function Footer() {
  return (
    <footer className="bg-gray-100 mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="bg-black rounded-3xl p-10 flex flex-col md:flex-row justify-between items-center -translate-y-24">
          <h2 className="text-3xl font-black text-white md:w-1/2 mb-6 md:mb-0">
            STAY UP TO DATE ABOUT OUR LATEST OFFERS
          </h2>
          <div className="flex flex-col space-y-3 w-full md:w-80">
            <input className="px-4 py-3 rounded-full" placeholder="Enter your email" />
            <button className="bg-white text-black font-bold py-3 rounded-full">Subscribe</button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm -mt-10">
          <div>
            <h4 className="font-bold mb-4 uppercase">Company</h4>
            <p className="text-gray-500 leading-loose">About / Features / Works / Career</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 uppercase">Help</h4>
            <p className="text-gray-500 leading-loose">Customer Support / Delivery / Terms</p>
          </div>
        </div>
        <hr className="my-10" />
        <p className="text-center text-gray-400">Shop.co © 2000-2026, All Rights Reserved</p>
      </div>
    </footer>
  );
}