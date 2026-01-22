import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

// decorator -> entity, column, primary generated column.
@Entity()
export class UserEntity{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    email: string;

    @Column()
    password: string;

    
}