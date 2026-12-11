import { useEffect, useState } from "react";
import Ansi from "ansi-to-react";
import AnsiRequest from "../../api-client/api-models/generator/AnsiRequest.ts";
import { postGetHalfAnsi } from "../../api-client/requests/PostGetAnsi.ts";
import colorMap from "./ColorCodes";

function StyleCodeParser({ textToBeParsed }: { textToBeParsed: string | undefined }) {
    const [ansiResult, setAnsiResult] = useState<{ source: string; ansi: string } | null>(null);

    useEffect(() => {
        if (!textToBeParsed) {
            return;
        }

        let isCurrentRequest = true;
        const timeout = window.setTimeout(() => {
            void postGetHalfAnsi(new AnsiRequest(textToBeParsed))
                .then((ansi) => {
                    if (isCurrentRequest) {
                        setAnsiResult({ source: textToBeParsed, ansi });
                    }
                })
                .catch((error: unknown) => {
                    if (isCurrentRequest) {
                        console.error("Failed to render ANSI preview:", error);
                    }
                });
        }, import.meta.env.VITE_ANSI_RENDER_COOLDOWN || 3000);

        return () => {
            isCurrentRequest = false;
            window.clearTimeout(timeout);
        };
    }, [textToBeParsed]);

    const parseTextWithStyles = (
        text: string, defaultCode?: string,
    ) => {
        const parts =
            text
                .split(/(&[0-9a-fk-or]|\n)/)
                .filter(value => value !== "");

        let currentColor: string | null = defaultCode && colorMap[defaultCode] ? colorMap[defaultCode] : null;
        let isBold = false;
        let isItalic = false;
        let isStrikethrough = false;
        let isObfuscated = false;
        let isUnderline = false;

        const resetStyles = () => {
            currentColor = defaultCode && colorMap[defaultCode] ? colorMap[defaultCode] : null;
            isBold = false;
            isItalic = false;
            isStrikethrough = false;
            isObfuscated = false;
            isUnderline = false;
        };

        return parts.map((part, index) => {
            const formatConditionalResetStyles = () => {
                const previousPart = parts[index - 1];
                if (!/&[0-9a-fk-o]/.test(previousPart)) {
                    resetStyles();
                }
            };

            if (colorMap[part]) {
                formatConditionalResetStyles();
                currentColor = colorMap[part];
                return null;
            }

            if (part === "&k") {
                formatConditionalResetStyles();
                isObfuscated = true;
                return null;
            }

            if (part === "&l") {
                formatConditionalResetStyles();
                isBold = true;
                return null;
            }

            if (part === "&m") {
                formatConditionalResetStyles();
                isStrikethrough = true;
                return null;
            }

            if (part === "&n") {
                formatConditionalResetStyles();
                isUnderline = true;
                return null;
            }

            if (part === "&o") {
                formatConditionalResetStyles();
                isItalic = true;
                return null;
            }

            if (part === "&r") {
                resetStyles();
                return null;
            }

            if (part === "\n") {
                return <br key={index} />;
            }

            const style = {
                color: currentColor || "inherit",
                fontWeight: isBold ? "bold" : "normal",
                fontStyle: isItalic ? "italic" : "normal",
                textDecoration: [
                    isStrikethrough ? "line-through" : "",
                    isUnderline ? "underline" : "",
                ].join(" "),
            };

            return (
                <span key={index} style={style}>
                    {isObfuscated ? part.replace(/./g, "[]") : part}
                </span>
            );
        });
    };

    return (
        <>
            {textToBeParsed && ansiResult?.source === textToBeParsed
                ? <span style={{ whiteSpace: "pre-wrap" }}><Ansi className="style-code-parser-ansi">{ansiResult.ansi}</Ansi></span>
                : textToBeParsed && parseTextWithStyles(textToBeParsed, "&7")}
        </>
    );
}

export default StyleCodeParser;
