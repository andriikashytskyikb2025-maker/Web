function Sidebar() {
  return (
    <aside className="w-full md:w-1/3 bg-[#283635] text-white p-8 flex flex-col gap-6">
      <div className="flex justify-center">
        <img 
          src="/photo.jpg" 
          alt="Andrii Kashytskyi" 
          className="w-44 h-48 object-cover rounded-md border-2 border-[#4a6361]"
        />
      </div>

      <div className="border-b border-[#4a6361] pb-4 text-sm space-y-2 break-all">
        <p>
          <a href="tel:+380988810916" className="hover:text-teal-300 transition">
             +380988810916
          </a>
        </p>
        <p>
          <a href="mailto:andriykashytskyi@gmail.com" className="hover:text-teal-300 transition">
             andriykashytskyi@gmail.com
          </a>
        </p>
      </div>

      <div>
        <h2 className="text-lg font-bold tracking-wider border-b-2 border-[#4a6361] pb-1 mb-3">
          SOFT SKILLS
        </h2>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-200">
          <li>Teamwork</li>
          <li>Time management</li>
          <li>Communication</li>
          <li>Adaptability</li>
          <li>Problem-solving</li>
          <li>Emotional intelligence</li>
        </ul>
      </div>

      <div>
        <h2 className="text-lg font-bold tracking-wider border-b-2 border-[#4a6361] pb-1 mb-3">
          LANGUAGE
        </h2>
        <ul className="space-y-1 text-sm text-gray-200">
          <li>English - B1+</li>
          <li>Polish - A2</li>
          <li>Ukrainian - native</li>
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;