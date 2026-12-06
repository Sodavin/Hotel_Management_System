import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::pool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
export const pool = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pool.url(options),
    method: 'get',
})

pool.definition = {
    methods: ["get","head"],
    url: '/facilities/mekong-view-pool',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::pool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
pool.url = (options?: RouteQueryOptions) => {
    return pool.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::pool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
pool.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pool.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::pool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
pool.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pool.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::pool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
    const poolForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pool.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::pool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
        poolForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pool.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::pool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
        poolForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pool.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pool.form = poolForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::gym
 * @see app/Http/Controllers/Hotel/HotelPageController.php:93
 * @route '/facilities/gym'
 */
export const gym = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: gym.url(options),
    method: 'get',
})

gym.definition = {
    methods: ["get","head"],
    url: '/facilities/gym',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::gym
 * @see app/Http/Controllers/Hotel/HotelPageController.php:93
 * @route '/facilities/gym'
 */
gym.url = (options?: RouteQueryOptions) => {
    return gym.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::gym
 * @see app/Http/Controllers/Hotel/HotelPageController.php:93
 * @route '/facilities/gym'
 */
gym.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: gym.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::gym
 * @see app/Http/Controllers/Hotel/HotelPageController.php:93
 * @route '/facilities/gym'
 */
gym.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: gym.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::gym
 * @see app/Http/Controllers/Hotel/HotelPageController.php:93
 * @route '/facilities/gym'
 */
    const gymForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: gym.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::gym
 * @see app/Http/Controllers/Hotel/HotelPageController.php:93
 * @route '/facilities/gym'
 */
        gymForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: gym.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::gym
 * @see app/Http/Controllers/Hotel/HotelPageController.php:93
 * @route '/facilities/gym'
 */
        gymForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: gym.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    gym.form = gymForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
export const steamSauna = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: steamSauna.url(options),
    method: 'get',
})

steamSauna.definition = {
    methods: ["get","head"],
    url: '/facilities/steam-and-sauna',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
steamSauna.url = (options?: RouteQueryOptions) => {
    return steamSauna.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
steamSauna.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: steamSauna.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
steamSauna.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: steamSauna.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
    const steamSaunaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: steamSauna.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
        steamSaunaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: steamSauna.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
        steamSaunaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: steamSauna.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    steamSauna.form = steamSaunaForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::laundry
 * @see app/Http/Controllers/Hotel/HotelPageController.php:103
 * @route '/facilities/laundry'
 */
export const laundry = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laundry.url(options),
    method: 'get',
})

laundry.definition = {
    methods: ["get","head"],
    url: '/facilities/laundry',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::laundry
 * @see app/Http/Controllers/Hotel/HotelPageController.php:103
 * @route '/facilities/laundry'
 */
laundry.url = (options?: RouteQueryOptions) => {
    return laundry.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::laundry
 * @see app/Http/Controllers/Hotel/HotelPageController.php:103
 * @route '/facilities/laundry'
 */
laundry.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: laundry.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::laundry
 * @see app/Http/Controllers/Hotel/HotelPageController.php:103
 * @route '/facilities/laundry'
 */
laundry.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: laundry.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::laundry
 * @see app/Http/Controllers/Hotel/HotelPageController.php:103
 * @route '/facilities/laundry'
 */
    const laundryForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: laundry.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::laundry
 * @see app/Http/Controllers/Hotel/HotelPageController.php:103
 * @route '/facilities/laundry'
 */
        laundryForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laundry.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::laundry
 * @see app/Http/Controllers/Hotel/HotelPageController.php:103
 * @route '/facilities/laundry'
 */
        laundryForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: laundry.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    laundry.form = laundryForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::golf
 * @see app/Http/Controllers/Hotel/HotelPageController.php:108
 * @route '/facilities/golf'
 */
export const golf = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: golf.url(options),
    method: 'get',
})

golf.definition = {
    methods: ["get","head"],
    url: '/facilities/golf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::golf
 * @see app/Http/Controllers/Hotel/HotelPageController.php:108
 * @route '/facilities/golf'
 */
golf.url = (options?: RouteQueryOptions) => {
    return golf.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::golf
 * @see app/Http/Controllers/Hotel/HotelPageController.php:108
 * @route '/facilities/golf'
 */
golf.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: golf.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::golf
 * @see app/Http/Controllers/Hotel/HotelPageController.php:108
 * @route '/facilities/golf'
 */
golf.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: golf.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::golf
 * @see app/Http/Controllers/Hotel/HotelPageController.php:108
 * @route '/facilities/golf'
 */
    const golfForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: golf.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::golf
 * @see app/Http/Controllers/Hotel/HotelPageController.php:108
 * @route '/facilities/golf'
 */
        golfForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: golf.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::golf
 * @see app/Http/Controllers/Hotel/HotelPageController.php:108
 * @route '/facilities/golf'
 */
        golfForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: golf.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    golf.form = golfForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::spa
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
export const spa = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: spa.url(options),
    method: 'get',
})

spa.definition = {
    methods: ["get","head"],
    url: '/facilities/spa-and-massage',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::spa
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
spa.url = (options?: RouteQueryOptions) => {
    return spa.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::spa
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
spa.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: spa.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::spa
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
spa.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: spa.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::spa
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
    const spaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: spa.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::spa
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
        spaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: spa.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::spa
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
        spaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: spa.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    spa.form = spaForm
const facilities = {
    pool: Object.assign(pool, pool),
gym: Object.assign(gym, gym),
steamSauna: Object.assign(steamSauna, steamSauna),
laundry: Object.assign(laundry, laundry),
golf: Object.assign(golf, golf),
spa: Object.assign(spa, spa),
}

export default facilities