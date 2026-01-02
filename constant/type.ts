
export type NavBarProps={
  openNav: ()=> void;
}

export type MobileNavPros={
    showNav: boolean;
    closeNav: ()=> void;
}

export type SectionHeadingProps={
  heading: string;
  subHeading: string;
}

export interface Category {
  id: number;
  categoryName: string;
  openPositions: number;
  icon: React.JSX.Element  ;
}

export interface CategoryCardProps {
  category: Category;
}

export interface Job {
  id: number;
  image: string;
  title: string;
  location: string;
  jobType: string;
  urgency: string;
}

export type JobCardProps={
    job: Job
}

export interface TopCompany {
  id: number;
  image: string;
  name: string;
  position: string;
  location: string;
}

export type TopCompanyProps={
    data : TopCompany
}

export type PriceProps ={
  type:string,
  price: string
}

export type ReviewCardProps ={
  image: string,
  title: string,
  username: string,
  userRole: string
}