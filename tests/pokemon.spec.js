const { test, expect } = require('@playwright/test');

test('GET - Validate Pikachu information', async ({ request }) => {

    const response = await request.get('pokemon/pikachu');

    console.log('Request URL:', response.url());
    console.log('Status:', response.status());

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.name).toBe('pikachu');
    expect(data.id).toBe(25);

    const types = data.types.map(
        item => item.type.name
    );

    expect(types).toContain('electric');

    expect(data.abilities.length).toBeGreaterThan(0);

});

test('GET - Validate Charizard', async ({ request }) => {

    const response = await request.get('pokemon/charizard');

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.name).toBe('charizard');
    expect(data.id).toBe(6);

    const types = data.types.map(
        item => item.type.name
    );

    expect(types).toContain('fire');

});

test('GET - Validate Bulbasaur', async ({ request }) => {

    const response = await request.get('pokemon/bulbasaur');

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.name).toBe('bulbasaur');
    expect(data.id).toBe(1);

    const types = data.types.map(
        item => item.type.name
    );

    expect(types).toContain('grass');

});

test('GET - Validate Electric Type', async ({ request }) => {

    const response = await request.get('type/electric');

    expect(response.status()).toBe(200);

    const data = await response.json();

    expect(data.name).toBe('electric');

    expect(data.pokemon.length).toBeGreaterThan(0);

});

test('GET - Validate Pokemon not found', async ({ request }) => {

    const response = await request.get('pokemon/999999');

    expect(response.status()).toBe(404);

});
