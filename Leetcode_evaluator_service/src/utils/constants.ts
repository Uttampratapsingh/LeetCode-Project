export const PYTHON_IMAGE= "python:3.8-slim" 
export const JAVA_IMAGE = "openjdk:11-jdk-slim" 
export const CPP_IMAGE = "gcc:latest" //This is the Docker image for running C code. It uses the latest version of the GCC compiler.
export const submission_queue= "SubmissionQueue" //This is the name of the queue where submission jobs will be added. It is used to identify the queue in the system.

//this will represent the header size of the docker stream
//docker stream header will contain data about type of stream ie. stout/stderr
// and the length of the data
export const DOCKER_STREAM_HEADER_SIZE = 8
