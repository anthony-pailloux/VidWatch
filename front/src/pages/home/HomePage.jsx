import { Fragment } from "react";
import TagFilter from "../../components/video/TagFilter";
import PageWithSidebar from "../../components/layout/PageWithSidebar";

const HOME_LIST_SECTIONS = [
  {
    title: "Vidéos les plus likées",
    titleClassName: "home-section-title",
  },
  {
    title: "Vidéos les plus récentes",
    titleClassName: "home-section-title home-section-title-secondary",
  },
];

function HomePage() {
  return (
    <PageWithSidebar>
      <TagFilter />

      {HOME_LIST_SECTIONS.map((section) => (
        <Fragment key={section.title}>
          <h2 className={section.titleClassName}>{section.title}</h2>
          <div className="home-page">
            <div className="list-cards" />
          </div>
        </Fragment>
      ))}
    </PageWithSidebar>
  );
}

export default HomePage;
