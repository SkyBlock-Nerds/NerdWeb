import BaseGenerator from "../BaseGenerator.tsx";
import SingleDialogueRequest from "../../../api-client/api-models/generator/SingleDialogueRequest.ts";
import SkinTextureField from "../../../components/input-fields/impl/small-text/SkinTextureField.tsx";
import MaxLineLengthField from "../../../components/input-fields/impl/number/MaxLineLengthField.tsx";
import NpcNameField from "../../../components/input-fields/impl/small-text/NpcNameField.tsx";
import AbiphoneField from "../../../components/input-fields/impl/checkbox/AbiphoneField.tsx";
import SingleNpcDialogueLineListField
    from "../../../components/input-fields/impl/custom/list/SingleNpcDialogueLineListField.tsx";
import { useLocation } from "react-router-dom";
import { ensureInstanceOf } from "../../../utils/ensureInstanceOf.ts";
import { CreateNpcTag } from "../../../utils/CreateNpcTag.ts";
import TexturePackField from "../../../components/input-fields/impl/dropdown/TexturePackField.tsx";

function SingleDialogueGenerator() {
    const location = useLocation();
    const recoveredRequest = ensureInstanceOf(location.state?.recoveredRequest, SingleDialogueRequest);

    return (
        <BaseGenerator<SingleDialogueRequest>
            defaultRequest={recoveredRequest || new SingleDialogueRequest()}
            endpoint="/generator/dialogue/single"
            supportsAnsi
        >
            {(currentRequest, setCurrentRequest) => (
                <>
                    <div className="mb-3">
                        <NpcNameField
                            value={currentRequest.npcName}
                            setValue={(value) =>
                                setCurrentRequest((prev) => {
                                    const updatedRequest = new SingleDialogueRequest();
                                    Object.assign(updatedRequest, prev, { npcName: value });
                                    return updatedRequest;
                                })
                            }
                        />
                    </div>
                    <div className="mb-3">
                        <SingleNpcDialogueLineListField
                            setValue={(value) =>
                                setCurrentRequest((prev) => {
                                    const updatedRequest = new SingleDialogueRequest();
                                    Object.assign(updatedRequest, prev, { dialogue: value });
                                    return updatedRequest;
                                })
                            }
                            npcNameFormatted={CreateNpcTag(currentRequest.npcName || "NPC Name", currentRequest.abiphone || false) + "&f"}
                        />
                    </div>
                    <div className="mb-3">
                        <MaxLineLengthField
                            value={currentRequest.maxLineLength}
                            setValue={(value) =>
                                setCurrentRequest((prev) => {
                                    const updatedRequest = new SingleDialogueRequest();
                                    Object.assign(updatedRequest, prev, { maxLineLength: value });
                                    return updatedRequest;
                                })
                            }
                        />
                    </div>
                    <div className="mb-3">
                        <AbiphoneField
                            value={currentRequest.abiphone}
                            setValue={(value) =>
                                setCurrentRequest((prev) => {
                                    const updatedRequest = new SingleDialogueRequest();
                                    Object.assign(updatedRequest, prev, { abiphone: value });
                                    return updatedRequest;
                                })
                            }
                        />
                    </div>
                    <div className="mb-3">
                        <TexturePackField
                            value={currentRequest.texturePack}
                            setValue={(value) =>
                                setCurrentRequest((prev) => {
                                    const updatedRequest = new SingleDialogueRequest();
                                    Object.assign(updatedRequest, prev, { texturePack: value });
                                    return updatedRequest;
                                })
                            }
                        />
                    </div>
                    <div className="mb-3">
                        <SkinTextureField
                            value={currentRequest.skinValue}
                            setValue={(value) =>
                                setCurrentRequest((prev) => {
                                    const updatedRequest = new SingleDialogueRequest();
                                    Object.assign(updatedRequest, prev, { skinValue: value });
                                    return updatedRequest;
                                })
                            }
                        />
                    </div>
                </>
            )}
        </BaseGenerator>
    );
}

export default SingleDialogueGenerator;
