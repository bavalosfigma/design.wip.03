"use client";

import { useState } from "react";
import CreativeToolsStatement from "./CreativeToolsStatement";
import RecentArticles from "./RecentArticles";
import IntroArticle from "./IntroArticle";
import Navigation from "./Navigation";
import Graphic02 from "./Graphic02";
import SparkleGraphic from "./SparkleGraphic";
import SourceMaterialFrame from "./SourceMaterialFrame";
import WorkshopPhoto from "./WorkshopPhoto";
import { getCanvasContentMinHeight } from "../canvasLayout";

export default function DesignCanvas() {
  const [introSelected, setIntroSelected] = useState(false);
  const [photoSelected, setPhotoSelected] = useState(false);
  const [graphicSelected, setGraphicSelected] = useState(false);
  const [graphic02Selected, setGraphic02Selected] = useState(false);
  const [sourceMaterialSelected, setSourceMaterialSelected] = useState(false);
  const [statementSelected, setStatementSelected] = useState(false);
  const [recentArticlesSelected, setRecentArticlesSelected] = useState(false);

  const canvasActive =
    introSelected ||
    photoSelected ||
    graphicSelected ||
    graphic02Selected ||
    sourceMaterialSelected ||
    statementSelected ||
    recentArticlesSelected;

  const contentMinHeight = getCanvasContentMinHeight();

  return (
    <main
      className={[
        "relative w-full min-h-full",
        canvasActive ? "transparency-grid" : "bg-white",
      ].join(" ")}
      style={{ minHeight: `${contentMinHeight}px` }}
    >
      <Navigation />
      <IntroArticle onSelectionChange={setIntroSelected} />
      <WorkshopPhoto onSelectionChange={setPhotoSelected} />
      <Graphic02 onSelectionChange={setGraphic02Selected} />
      <SparkleGraphic onSelectionChange={setGraphicSelected} />
      <SourceMaterialFrame onSelectionChange={setSourceMaterialSelected} />
      <CreativeToolsStatement onSelectionChange={setStatementSelected} />
      <RecentArticles onSelectionChange={setRecentArticlesSelected} />
    </main>
  );
}