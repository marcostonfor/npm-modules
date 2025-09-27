import Showdown from "showdown";
import { _PrismExtension } from "./prism.js";

export class _Previewer {
  public _preview: HTMLElement | null;

  constructor() {
    this._preview = document.getElementById("preview");
  }

  load = (filePath: unknown) => {
    const converter = new Showdown.Converter();
    if (typeof filePath === "string") {
      fetch(filePath)
        .then((response) => response.text())
        .then((content) => {
          this._preview!.innerHTML = converter.makeHtml(content);
          const highlighter = new Showdown.Converter({
            extensions: [_PrismExtension.highlighting()],
            // También puedes añadir otras opciones de Showdown aquí
            tables: true,
            strikethrough: true,
          });
          return highlighter;
        })
        .catch((error) =>
          console.error("Error al cargar el archivo Markdown:", error)
        );
    }
  };
}
