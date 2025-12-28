import Docker from "dockerode"

async function createContainer ( imageName:string , cmdExecutable:string[] ) {
    const docker = new Docker()

    const container = await docker.createContainer({
        Image:imageName,
        Cmd:cmdExecutable,
        AttachStdin:true, //to enable input streams
        AttachStdout:true, //to enable output streams
        AttachStderr:true, //to enable error streams
        HostConfig:{
            Memory:256*1024*1024, //256MB It is the maximum amount of memory the container can use.
        },
        Tty:false, //to allocate a pseudo-TTY
        OpenStdin:true //keep the input stream open even no interaction is there
    })

    return container
}

export default createContainer