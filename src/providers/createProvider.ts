import {BaseProvider} from "./baseProvider";
import {OpenaiProvider} from "./openaiProvider";

export function createProvider(providerName:string,config:any):BaseProvider {
    switch(providerName){
        case 'qwen':
            return new OpenaiProvider(config);
        case 'gpt':
            return new OpenaiProvider(config);
        default:
            throw new Error('未找到对应的Provider');
    }
}