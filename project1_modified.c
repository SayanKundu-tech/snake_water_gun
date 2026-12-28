
// snake water gun game

#include <stdio.h>
#include <stdlib.h>
#include <time.h>


int main() {
    int num,n;
    static int you=0,com=0;

    do{
        srand(time(0));  // Changes the random sequence each time
    
        num = rand() % 3 ;
        printf(" Enter 0 for snake, 1 for water, 2 for gun, 3 to exit : ");
        scanf("%d", &n);
        if(n!=0 &&n!=1 && n!=2 && n!=3){
       
            printf("Enter a valid number!\n");
        }
        if(n==3){
                printf("You choose exit!  Thank you!\n");
                break;
        }
        printf("Computer chooses %d \n",num);
        
        if(n==num){
            printf("It's a draw!\n");
            printf("your score:%d   Computer score:%d\n",you,com);
        }
        else if(num==1 && n==0){
            printf("You won!\n");
            you++;
            printf("your score:%d   Computer score:%d\n",you,com);
            
        }
        else if(num==2 && n==0){
            printf("Computer won! You lose!\n");
            com++;
            printf("your score:%d   Computer score:%d\n",you,com);
        }
        else if(num==0 && n==1){
            printf("You won!\n");
            you++;
            printf("your score:%d   Computer score:%d\n",you,com);
        }
        else if(num==2 && n==1){
            printf("You won!\n");
            you++;
            printf("your score:%d   Computer score:%d\n",you,com);
        }
        else if(num==0 && n==2){
            printf("You won!\n");
            you++;
            printf("your score:%d   Computer score:%d\n",you,com);
        }
        else if(num==1 && n==2){
            printf("Computer won! You lose!\n");
            com++;
            printf("your score:%d   Computer score:%d\n",you,com);
        }
        
        
        
    }while(n!=3);

    printf("your score:%d   Computer score:%d\n",you,com);
    if(you>com)    printf("You won ! ");
    else if(you==com)    printf("It's a Draw ! ");
    else    printf("Computer won ! ");

    return 0;
}
