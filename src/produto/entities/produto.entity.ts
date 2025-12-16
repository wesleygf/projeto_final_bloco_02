import { IsNotEmpty, IsNumber, IsPositive } from "class-validator";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Categoria } from "../../categoria/entities/categoria.entity";

@Entity({name: 'tb_produtos'})
export class Produto{

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({length: 50, nullable: false})
    nome: string;

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    descricao: string;

    @IsNotEmpty()
    @IsPositive()
    @IsNumber({maxDecimalPlaces: 2})
    @Column({type: 'decimal',precision: 6, scale: 2, nullable:false})
    preco: number;

    @CreateDateColumn()
    dataCadastro: Date;

    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {onDelete: 'CASCADE', nullable: false})
    categoria: Categoria;
}