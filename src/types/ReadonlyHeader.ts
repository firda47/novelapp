// // plugins/SingleHeader.ts
// export default class SingleHeader {
//   static get isReadOnlySupported() {
//     return true;
//   }

//   private data: { text: string; level: number };
//   private api: any;
//   private config: any;
//   private wrapper: HTMLElement | null = null;
//   private isEdited: boolean = false;

//   constructor({ data, api, config }: { data: any; api: any; config: any }) {
//     this.data = {
//       text: data.text || config.placeholder || "Judul Cerita",
//       level: 1,
//     };
//     this.api = api;
//     this.config = config || {};
//     this.isEdited = !!data.text;
//   }

//   render() {
//     this.wrapper = document.createElement("div");
//     const heading = document.createElement("h1");
//     heading.textContent = this.data.text;
//     heading.classList.add("ce-header");

//     if (this.isEdited) {
//       heading.setAttribute("contenteditable", "false");
//       this.wrapper.setAttribute("data-readonly", "true");
//     } else {
//       heading.setAttribute("contenteditable", "true");
//     }

//     this.wrapper.classList.add("ce-block--no-drag");
//     this.wrapper.setAttribute("draggable", "false");

//     this.wrapper.appendChild(heading);
//     return this.wrapper;
//   }

//   save(blockContent: HTMLElement) {
//     const heading = blockContent.querySelector("h1");
//     const text = heading?.textContent || this.data.text;
//     if (text && !this.isEdited) {
//       this.isEdited = true;
//       if (this.wrapper) {
//         this.wrapper
//           .querySelector("h1")
//           ?.setAttribute("contenteditable", "false");
//         this.wrapper.setAttribute("data-readonly", "true");
//       }
//     }
//     return {
//       text,
//       level: 1,
//     };
//   }
// }

// TODO
// src/plugins/single-header.ts
export default class SingleHeader {
  static get isReadOnlySupported() {
    return true;
  }

  static get pasteConfig() {
    return {
      tags: ["H1", "H2", "H3", "H4", "H5", "H6"], // Tangani tag heading yang mungkin dipaste
    };
  }

  private data: { text: string; level: number };
  private api: any;
  private config: any;
  private wrapper: HTMLElement | null = null;
  private externalUpdate: boolean = false;
  private onChangeCallback: (data: { text: string; level: number }) => void;

  constructor({
    data,
    api,
    config,
  }: {
    data: any;
    api: any;
    config: {
      placeholder?: string;
      onExternalUpdate?: (data: { text: string }) => void;
    };
  }) {
    this.data = {
      text: data.text || config.placeholder || "Judul Cerita",
      level: 1,
    };
    this.api = api;
    this.config = config || {};
    this.onChangeCallback = config.onExternalUpdate || (() => {});
  }

  render() {
    this.wrapper = document.createElement("div");
    const heading = document.createElement("h1");
    heading.textContent = this.data.text;
    heading.classList.add("ce-header");
    heading.setAttribute("contenteditable", "false");
    this.wrapper.classList.add("ce-block--no-drag");
    this.wrapper.setAttribute("draggable", "false");
    this.wrapper.setAttribute("data-readonly", "true");
    this.wrapper.appendChild(heading);

    return this.wrapper;
  }

  save(blockContent: HTMLElement) {
    return {
      text: this.data.text,
      level: 1,
    };
  }

  onPaste(event: CustomEvent) {
    if (event.type === "tag") {
      const element = event.detail.data; // Elemen yang dipaste (misalnya <h1>, <h2>, dll.)
      const text = element.textContent || this.data.text;

      // Update header yang ada alih-alih menambah baru
      this.updateData(text);

      // Cegah block header baru ditambahkan
      this.api.blocks.delete(); // Hapus block yang baru dipaste
    }
  }

  updateData(newText: string) {
    if (this.data.text !== newText) {
      this.externalUpdate = true;
      this.data.text = newText;

      if (this.wrapper) {
        const heading = this.wrapper.querySelector("h1");
        if (heading) {
          heading.textContent = newText;
        }
      }

      this.onChangeCallback(this.data);
      this.externalUpdate = false;
    }
  }

  merged(blockData: any) {
    if (!this.externalUpdate && blockData.text !== this.data.text) {
      this.data.text = blockData.text;
      this.onChangeCallback(this.data);
    }
    return true;
  }

  static get sanitize() {
    return {
      text: {},
      level: {},
    };
  }
}
