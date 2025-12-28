import CppExecutor from "../containers/CppExecutor"
import JavaExecutor from "../containers/JavaExecutor"
import PythonExecutor from "../containers/PythonExecutor"
import CodeExecutorStrategy from "../types/CodeExecutorStrategy"


export default function createExecutor(codeLanguage: string): CodeExecutorStrategy | null {
    console.log("Creating executor for language: ",codeLanguage)
    codeLanguage = codeLanguage.trim().toLowerCase()
    switch (codeLanguage) {
        case 'java': 
            return new JavaExecutor()
        case 'cpp':
            return new CppExecutor()
        case 'python':
            return new PythonExecutor()
        default:
            return null
    }
}