const menuSections = [
  {
    title: "Appetizers",
    items: [
      {
        image: "fries.jfif",
        dish: "French Fries",
        price: "79",
        description:
          'Crispy sa gawas,soft sa sulod.Kung ikaw ra isa ani,sure ko mag-order pa ka og isa.Perfect pang"chika-chika" snack.',
      },
      {
        image: "chicknwings.jfif",
        dish: "Chicken Wings (4pcs)",
        price: "129",
        description:
          "Juicy ug flavorful nga makalimot ka sa ngalan nimo Yeah.",
      },
      {
        image: "rolls.jfif",
        dish: "Spring Rolls",
        price: "99",
        description:
          "Crunchy nga kada paak satisfying kaayo.Gamay tan-awon pero kusog makabusog.",
      },
      {
        image: "e16b5bb3-757d-47fb-9780-6abc3c208161.jfif",
        dish: "Nachos with Cheese",
        price: "119",
        description:
          "Loaded with cheese nga murag dili kahibalo mohunong.Perfect pang barkada daghan mo mahurot ani.",
      },
      {
        image: "lumpia.jfif",
        dish: "Cheese Sticks",
        price: "109",
        description: "Strechy kaayo ang cheese,somuch ",
      },
    ],
  },

  {
    title: "Main Courses",
    items: [
      {
        image: "chick.jfif",
        dish: "Noak Special Fried Chicken",
        price: "169",
        description: "Crispy sa gawas,juicy sa sulod.",
      },
      {
        image: "steak.jfif",
        dish: "Pork BBQ with Rice",
        price: "149",
        description: "Sweet,smokey,ug sakto kaayo ang timpla.",
      },
      {
        image: "egg.jfif",
        dish: "Creamy Carbonara",
        price: "159",
        description: "Creamy kaayo somuch.",
      },
      {
        image: "f18b05dd-6801-46b7-a6b2-34924693d4c5.jfif",
        dish: "Noak Overload Burger",
        price: "179",
        description:
          "DAKO KAAYO juicy ug loaded.Dili ni pang shy type.",
      },
      {
        image: "pastil.jfif",
        dish: "Beef Tapa with Egg",
        price: "169",
        description: "Classic pero grabi kalami.",
      },
    ],
  },

  {
    title: "Desserts",
    items: [
      {
        image: "halo.png",
        dish: "Halo-Halo Special",
        price: "119",
        description:
          "Syempre bugnaw colorful,perfect para sa init ug ulo.",
      },
      {
        image: "choco.png",
        dish: "Chocolate Moist Cake",
        price: "109",
        description: "Moist kaayo syempre.",
      },
      {
        image: "icecrream.png",
        dish: "Ice Cream Sundae",
        price: "89",
        description: "lami maka bugnaw.",
      },
      {
        image: "leche.png",
        dish: "Leche Flan",
        price: "79",
        description: "Creamy ug tam-is sakto lang.",
      },
      {
        image: "ice.jfif",
        dish: "Browine with Ice Cream",
        price: "120",
        description: 'lami nga combo maka "wow".',
      },
    ],
  },
];

export default function Menu() {
  return (
    <main>
      <section className="menu">
        <div className="container">
          <h1>OUR MENU!</h1>

          {menuSections.map((section) => (
            <div
              className="menu-section"
              key={section.title}
            >
              <h2>{section.title}</h2>

              <ul>
                {section.items.map((item) => (
                  <li key={item.dish}>
                    <img
                      className="dish-img"
                      src={`/img/${item.image}`}
                      alt={item.dish}
                    />

                    <div className="details">
                      <div className="title-row">
                        <span className="dish">
                          {item.dish}
                        </span>

                        <span className="price">
                          ₱ {item.price}
                        </span>
                      </div>

                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}