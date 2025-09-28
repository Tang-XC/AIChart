import { Files } from "openai/resources/files";

export interface FileInputProps {
    
}
export interface FileInputEmits {
    (e:"change",value:FileList):void
}