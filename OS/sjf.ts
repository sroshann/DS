// TYPESCRIPT -> npx tsx file.ts
class NodeTS {

    id: number
    arrival: number
    burst: number
    waiting: number
    turnAround: number

    constructor(id: number = 0, arrival: number = 0, burst: number = 0) {

        this.id = id
        this.arrival = arrival
        this.burst = burst
        this.waiting = 0
        this.turnAround = 0

    }

}

let execute: NodeTS
let temp: NodeTS | null = null

const process: NodeTS[] = [

    new NodeTS(1, 0, 7),
    new NodeTS(2, 2, 4),
    new NodeTS(3, 4, 1),
    new NodeTS(4, 5, 4)

]

//Sort nodes on the basis of arrival time
process.sort((a: NodeTS, b: NodeTS) => a.arrival - b.arrival)

// Executing
let currentTime: number = 0
let shift: number = 0 // Detemines the index of executing process

process.forEach((data: NodeTS, index: number) => {

    execute = data
    shift = index

    // Finding next shortest pocess under current 'currentTime'
    process.slice(index + 1).forEach((data: NodeTS, i: number) => {

        if (data?.arrival <= currentTime && data?.burst < execute?.burst) {

            execute = data
            shift = index + i + 1 // Inorder to get the index from original array

        }

    })

    execute.waiting = currentTime - execute?.arrival
    currentTime += execute?.burst
    execute.turnAround = execute?.waiting + execute?.burst

    // Swapping the executed process with current index process
    if (shift !== index) {

        temp = process[index]
        process[index] = execute
        process[shift] = temp

    }

})

console.log(process)