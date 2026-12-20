// TYPESCRIPT -> npx tsx file.ts
class NodeTS {

    id: number
    arrival: number
    burst: number
    waiting: number
    turnAround: number
    io: boolean
    ioTime: number
    ioBurst: number
    ioStatus: string // n -> not shifter, s -> shifted
    ioReturnTime: number

    constructor(

        id: number = 0, arrival: number = 0, burst: number = 0, io: boolean = false,
        ioTime: number = 0, ioBurst: number = 0

    ) {

        this.id = id
        this.arrival = arrival
        this.burst = burst
        this.waiting = 0
        this.turnAround = 0
        this.io = io
        this.ioTime = ioTime
        this.ioBurst = ioBurst
        this.ioStatus = "n"
        this.ioReturnTime = 0

    }

}

let execute: NodeTS
let temp: NodeTS | null = null

const process: NodeTS[] = [

    new NodeTS(1, 0, 4, true, 3, 2),
    new NodeTS(2, 1, 3, true, 2, 1),
    new NodeTS(3, 2, 5, true, 4, 3)

]

//Sort nodes on the basis of arrival time
process.sort((a: NodeTS, b: NodeTS) => a.arrival - b.arrival)

// Executing
let currentTime: number = 0
let shift: number = 0 // Detemines the index of executing process

for (let index = 0; index < process.length; index++) {

    execute = process[index]
    shift = index

    // Finding next shortest pocess under current 'currentTime'
    process.slice(index + 1).forEach((data: NodeTS, i: number) => {

        // If the process's is shifted and executing after I/O, then it compared with the remaining burst time
        if (data?.io && data?.ioStatus === "s") {

            if (data?.ioReturnTime <= currentTime && data?.ioBurst < execute?.burst) {

                execute = data
                shift = index + i + 1 // Inorder to get the index from original array

            }

        }
        // Compared the first execution before I/O
        else if (data?.arrival <= currentTime && data?.burst < execute?.burst) {

            execute = data
            shift = index + i + 1 // Inorder to get the index from original array

        }

    })

    // Swapping the executed process with current index process
    if (shift !== index) {

        temp = process[index]
        process[index] = process[shift]
        process[shift] = temp

    }

    if (process[index]?.io && process[index]?.ioStatus === "s") {

        process[index].io = false
        // If the returning time is larger than current time, then the processor is idle state
        if (process[index].ioReturnTime > currentTime) currentTime = process[index].ioReturnTime
        else process[index].waiting += (currentTime - process[index].ioReturnTime)
        currentTime += process[index].ioBurst
        process[index].turnAround = process[index].waiting + process[index].ioBurst + 
                                    process[index].ioTime + process[index].burst

    } else {

        // Normal execution before I/O
        process[index].waiting = currentTime - process[index]?.arrival
        currentTime += process[index]?.burst
        process[index].turnAround = process[index]?.waiting + process[index]?.burst

    }

    if (process[index]?.io) {

        process[index].ioStatus = "s"
        process[index].ioReturnTime = currentTime + process[index].ioTime
        const removed = process.splice(index, 1)[0] // Remove the current item
        process.push(removed)  // Push it to back
        index--; // Decrement index to stay at the same position for next iteration

    }

}

console.log(process)