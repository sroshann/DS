#include <stdio.h>
#include <stdbool.h>
#include <string.h>

struct Node {

    int id, arrival, burst, ioTime, waiting, turnAround, shiftIndex, burst2, ioReturn;
    bool io;

} processes[ 20 ], io[ 20 ], temp;

void main() {

    int limit, currentTime = 0, i, ioIndex = 0, j, wSum = 0, tSum = 0;
    char option[ 10 ];
    float avgWTime = 0, avgTATime = 0;

    printf("Enter total number of processes ");
    scanf("%d",&limit);

    // Reading process details
    for( i = 0; i < limit; i++ ) {

        printf("Enter details of process %d\n", i + 1);
        processes[i].id = i + 1;
        processes[i].waiting = 0;
        processes[i].turnAround = 0;
        processes[i].ioTime = 0;
        processes[i].burst2 = 0;
        processes[i].ioReturn = 0;

        printf("Enter arrival time ");
        scanf("%d",&processes[i].arrival);

        printf("Enter burst time ");
        scanf("%d",&processes[i].burst);

        printf("Need I/O ? ( Y or N ) ");
        scanf("%s", option);

        if( strcmp( option, "Y" ) == 0 || strcmp( option, "y" ) == 0 ) {

            processes[i].io = true;
            printf("Enter I/O time ");
            scanf("%d",&processes[i].ioTime);

            printf("Enter burst after I/O ");
            scanf("%d",&processes[i].burst2);

        }
        else processes[i].io = false;

        printf("\n");

    }

    // Sorting
    for( i = 0; i < limit - 1; i++ ) {

        for( j = i + 1; j < limit; j++ ) {

            if( processes[i].arrival > processes[j].arrival ) {

                temp = processes[i];
                processes[i] = processes[j];
                processes[j] = temp;

            }

        }

    }

    // Executing process
    for( i = 0; i < limit; i++ ) {

        processes[ i ].waiting = currentTime - processes[ i ].arrival;
        currentTime += processes[ i ].burst;
        processes[ i ].turnAround = processes[ i ].waiting + processes[i].burst;

        if( processes[i].io ) {

            processes[i].shiftIndex = i;
            processes[i].ioReturn = currentTime + processes[i].ioTime;
            io[ ioIndex ] = processes[i];
            ioIndex++;

        }

    }

    // Executing I/O processes
    if( ioIndex > 0 ) {

        for( i = 0; i < ioIndex; i++ ) {

            if( io[i].ioReturn > currentTime ) {

                // Processor is idle
                currentTime += ( io[i].ioReturn - currentTime );
                io[i].turnAround += ( io[i].ioTime + io[i].burst2 );

            } else {

                // Already a process is running
                io[i].waiting += ( currentTime - io[i].ioReturn );
                currentTime += io[i].burst2;
                io[i].turnAround = io[i].waiting + io[i].burst + io[i].ioTime + io[i].burst2;

            }

            processes[ io[i].shiftIndex ] = io[i]; // Restoring process

        }

    }

    // Printing process
    for( i = 0; i < limit; i++ ) {

        printf("\nProcess %d\n", processes[i].id);
        printf("Arrival Time: %d\n", processes[i].arrival);
        printf("Burst Time: %d\n", processes[i].burst);
        printf("Waiting Time: %d\n", processes[i].waiting);
        printf("Turn Around Time: %d\n", processes[i].turnAround);
        wSum += processes[i].waiting;
        tSum += processes[i].turnAround;
        printf("\n");

    }

    // Finding Average
    avgWTime = ( float ) wSum / limit;
    avgTATime = ( float ) tSum / limit;
    printf("Average Waiting Time: %f\n", avgWTime);
    printf("Average Turn Around Time: %f\n", avgTATime);

}