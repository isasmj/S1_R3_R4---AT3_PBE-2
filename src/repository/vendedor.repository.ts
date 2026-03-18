import { db } from "../database/connection.database";
import { IVendedor } from "../models/vendedor.model";
import { ResultSetHeader } from "mysql2/promise";

export class VendedorRepository {

    async findAll(): Promise<IVendedor[]> {
        const [rows] = await db.execute<IVendedor[]>(
            'select * from vendedores;'
        );
        return rows;
    }

    async findById(id: number): Promise<IVendedor | undefined> {
        const sql = 'select * from vendedores where idVendedor = ?;';
        const [rows] = await db.execute<IVendedor[]>(sql, [id]);
        return rows[0];
    }

    async create(dados: Omit<IVendedor, 'id'>): Promise<ResultSetHeader> {
        const sql = 'insert into vendedores (nome, email, cpf, cargo, cargaHoraria) values (?,?,?,?,?);';
        const values = [dados.nome, dados.email, dados.cpf, dados.cargo, dados.cargaHoraria];
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }

    async update(id: number, dados: Omit<IVendedor, 'id'>): Promise<ResultSetHeader> {
        const sql = 'update vendedores set nome=?, email=?, cpf=?, cargo=?, cargaHoraria=? where idVendedor=?;';
        const values = [dados.nome, dados.email, dados.cpf, dados.cargo, dados.cargaHoraria, id];
        const [rows] = await db.execute<ResultSetHeader>(sql, values);
        return rows;
    }

    async delete(id: number): Promise<ResultSetHeader> {
        const sql = 'delete from vendedores where idVendedor = ?;';
        const [rows] = await db.execute<ResultSetHeader>(sql, [id]);
        return rows;
    }

};
