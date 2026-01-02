export const NavLinks = [
  {
    id: 1,
    url: "*",
    label: "Home",
  },
  {
    id: 2,
    url: "*",
    label: "Find Job",
  },
  {
    id: 3,
    url: "*",
    label: "Candidates",
  },
  {
    id: 4,
    url: "*",
    label: "Employers",
  },
  {
    id: 5,
    url: "*",
    label: "Blog",
  },
  {
    id: 6,
    url: "*",
    label: "Contact",
  }
];


export const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 4,
    slidesToSlide: 1 // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 2,
    slidesToSlide: 1 // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  }
};

export const responsiveReview = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  }
};