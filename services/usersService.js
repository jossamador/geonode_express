const { users } = require('../routes/data');
const { getNextId, buildServiceError } = require('./serviceUtils');

class UsersService {
    getAll() {
        return users;
    }

    getById(id) {
        const parsedId = Number(id);
        const user = users.find((item) => item.id === parsedId);

        if (!user) {
            throw buildServiceError(404, 'Usuario no encontrado', { message: 'Usuario no encontrado' });
        }

        return user;
    }

    create(data) {
        const { name, username, password } = data;

        if (!name || !username || !password) {
            throw buildServiceError(400, 'Los campos name, username y password son obligatorios', {
                statusCode: 400,
                message: 'Los campos name, username y password son obligatorios',
            });
        }

        const usernameExists = users.some((user) => user.username === username);
        if (usernameExists) {
            throw buildServiceError(400, 'El username ya existe', {
                statusCode: 400,
                message: 'El username ya existe',
            });
        }

        const newUser = {
            id: getNextId(users),
            name,
            username,
            password,
        };

        users.push(newUser);
        return newUser;
    }

    update(id, changes) {
        const parsedId = Number(id);
        const { name, username, password } = changes;
        const user = users.find((item) => item.id === parsedId);

        if (!user) {
            throw buildServiceError(404, 'Usuario no encontrado', {
                statusCode: 404,
                message: 'Usuario no encontrado',
            });
        }

        if (name === undefined && username === undefined && password === undefined) {
            throw buildServiceError(400, 'Debes enviar al menos un campo para actualizar', {
                statusCode: 400,
                message: 'Debes enviar al menos un campo para actualizar',
            });
        }

        if (username !== undefined) {
            const usernameExists = users.some((item) => item.username === username && item.id !== parsedId);
            if (usernameExists) {
                throw buildServiceError(400, 'El username ya existe', {
                    statusCode: 400,
                    message: 'El username ya existe',
                });
            }
        }

        user.name = name ?? user.name;
        user.username = username ?? user.username;
        user.password = password ?? user.password;

        return user;
    }

    remove(id) {
        const parsedId = Number(id);
        const index = users.findIndex((item) => item.id === parsedId);

        if (index === -1) {
            throw buildServiceError(404, 'Usuario no encontrado', {
                statusCode: 404,
                message: 'Usuario no encontrado',
            });
        }

        users.splice(index, 1);
    }
}

module.exports = UsersService;
