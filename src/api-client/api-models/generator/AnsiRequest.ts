import { minecraftPackString } from "../../requests/GetAutocomplete.ts";

class AnsiRequest {
    text: string;
    maxLineLength?: number;
    texturePack?: string;

    constructor(
        text: string = "",
        maxLineLength: number = 91,
        texturePack: string = minecraftPackString,
    ) {
        this.text = text;
        this.maxLineLength = maxLineLength;
        this.texturePack = texturePack;
    }
}

export default AnsiRequest;