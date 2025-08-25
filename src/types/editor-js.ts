export interface IEditorJS {
  blocks: {
    id: string;
    type: string;
    data: {
      text: string;
    };
  }[];
}
