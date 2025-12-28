export default function codeCreator(startingCode: string, endCode: string, userCode: string): string {
    return `${startingCode}\n${userCode}\n${endCode}`
}

/**
 * 
 * For Python and Java Endcode can be passed as empty string
 * 
 */