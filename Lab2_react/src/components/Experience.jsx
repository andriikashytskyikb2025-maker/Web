function Experience() {
  return (
    <section className="mb-6">
      <h2 className="text-xl font-bold text-[#283635] tracking-wide border-b-2 border-[#283635] pb-1 mb-4">
        EXPERIENCE
      </h2>

      <article className="mb-5">
        <h3 className="text-lg font-bold text-gray-900">Glovo</h3>
        <p className="text-teal-700 font-semibold text-sm mb-2">Delivery Specialist</p>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
          <li>Customer support via chat and email regarding orders, delivery status, and refunds</li>
          <li>Resolving delivery issues, tracking packages, and coordinating with couriers in real time</li>
          <li>Providing clear, empathetic updates until the customer's issue is fully resolved</li>
        </ul>
      </article>

      <article>
        <h3 className="text-lg font-bold text-gray-900">Facet</h3>
        <p className="text-teal-700 font-semibold text-sm mb-2">Waiter</p>
        <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
          <li>Processing order inquiries, live status updates, and delivery issues via chat and ticket systems</li>
          <li>Resolving client complaints, payment errors, and refund requests in line with platform guidelines</li>
          <li>Coordinating communication between couriers, partner venues, and customers to ensure smooth resolution</li>
        </ul>
      </article>
    </section>
  );
}

export default Experience;