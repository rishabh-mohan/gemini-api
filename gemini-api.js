import { openVertexAI } from "./Browser.js";
import { askVertexAI } from "./Browser.js";
import { swapModel } from "./Browser.js";
import { CLIQuery } from './CLIQuery.js';

const { page } = await openVertexAI();
const sc = new CLIQuery();

while(true) {
    var request = await sc.ask("");
    while (request.trim() === "prompt" || request.trim() === "" || request.trim() === "model") {
        console.log("Please enter a valid prompt/model");
        request = await sc.ask("");
    }
    if (request.startsWith("prompt")) {
        await sc.answer(await askVertexAI(page, request.substring(6)));
    } else if (request.startsWith("model")) {
        const modelSuccess = await swapModel(page, request.substring(5).trim());
        await sc.answer(modelSuccess);
    } else {
        sc.answer("Invalid Request");
    }
}