import { Files } from "openai/resources/files";

export interface FileInputProps {
    type: string
}
export interface FileInputEmits {
    (e:"change",value:FileList):void
}