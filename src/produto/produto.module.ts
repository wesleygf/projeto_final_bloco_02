import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Produto } from "./entities/produto.entity";
import { CategoriaModule } from "../categoria/categoria.module";
import { ProdutoService } from "./service/produto.service";
import { ProdutoController } from "./controller/produto.controller";


@Module({
 imports: [TypeOrmModule.forFeature([Produto]), CategoriaModule],
 providers:[ProdutoService],
 controllers:[ProdutoController]
})
export class ProdutoModule{}