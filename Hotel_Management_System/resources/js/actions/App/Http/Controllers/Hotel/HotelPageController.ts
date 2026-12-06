import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
export const suites = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: suites.url(options),
    method: 'get',
})

suites.definition = {
    methods: ["get","head"],
    url: '/suites',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
suites.url = (options?: RouteQueryOptions) => {
    return suites.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
suites.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: suites.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
suites.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: suites.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
    const suitesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: suites.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
        suitesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: suites.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::suites
 * @see app/Http/Controllers/Hotel/HotelPageController.php:19
 * @route '/suites'
 */
        suitesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: suites.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    suites.form = suitesForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suiteDetail
 * @see app/Http/Controllers/Hotel/HotelPageController.php:39
 * @route '/suites/{room}'
 */
export const suiteDetail = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: suiteDetail.url(args, options),
    method: 'get',
})

suiteDetail.definition = {
    methods: ["get","head"],
    url: '/suites/{room}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suiteDetail
 * @see app/Http/Controllers/Hotel/HotelPageController.php:39
 * @route '/suites/{room}'
 */
suiteDetail.url = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { room: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { room: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    room: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        room: typeof args.room === 'object'
                ? args.room.id
                : args.room,
                }

    return suiteDetail.definition.url
            .replace('{room}', parsedArgs.room.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suiteDetail
 * @see app/Http/Controllers/Hotel/HotelPageController.php:39
 * @route '/suites/{room}'
 */
suiteDetail.get = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: suiteDetail.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::suiteDetail
 * @see app/Http/Controllers/Hotel/HotelPageController.php:39
 * @route '/suites/{room}'
 */
suiteDetail.head = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: suiteDetail.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::suiteDetail
 * @see app/Http/Controllers/Hotel/HotelPageController.php:39
 * @route '/suites/{room}'
 */
    const suiteDetailForm = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: suiteDetail.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::suiteDetail
 * @see app/Http/Controllers/Hotel/HotelPageController.php:39
 * @route '/suites/{room}'
 */
        suiteDetailForm.get = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: suiteDetail.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::suiteDetail
 * @see app/Http/Controllers/Hotel/HotelPageController.php:39
 * @route '/suites/{room}'
 */
        suiteDetailForm.head = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: suiteDetail.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    suiteDetail.form = suiteDetailForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::mekongViewPool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
export const mekongViewPool = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mekongViewPool.url(options),
    method: 'get',
})

mekongViewPool.definition = {
    methods: ["get","head"],
    url: '/facilities/mekong-view-pool',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::mekongViewPool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
mekongViewPool.url = (options?: RouteQueryOptions) => {
    return mekongViewPool.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::mekongViewPool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
mekongViewPool.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mekongViewPool.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::mekongViewPool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
mekongViewPool.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: mekongViewPool.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::mekongViewPool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
    const mekongViewPoolForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: mekongViewPool.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::mekongViewPool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
        mekongViewPoolForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mekongViewPool.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::mekongViewPool
 * @see app/Http/Controllers/Hotel/HotelPageController.php:88
 * @route '/facilities/mekong-view-pool'
 */
        mekongViewPoolForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mekongViewPool.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    mekongViewPool.form = mekongViewPoolForm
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
* @see \App\Http\Controllers\Hotel\HotelPageController::steamAndSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
export const steamAndSauna = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: steamAndSauna.url(options),
    method: 'get',
})

steamAndSauna.definition = {
    methods: ["get","head"],
    url: '/facilities/steam-and-sauna',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamAndSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
steamAndSauna.url = (options?: RouteQueryOptions) => {
    return steamAndSauna.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamAndSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
steamAndSauna.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: steamAndSauna.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamAndSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
steamAndSauna.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: steamAndSauna.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamAndSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
    const steamAndSaunaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: steamAndSauna.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamAndSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
        steamAndSaunaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: steamAndSauna.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::steamAndSauna
 * @see app/Http/Controllers/Hotel/HotelPageController.php:98
 * @route '/facilities/steam-and-sauna'
 */
        steamAndSaunaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: steamAndSauna.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    steamAndSauna.form = steamAndSaunaForm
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
* @see \App\Http\Controllers\Hotel\HotelPageController::spaAndMassage
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
export const spaAndMassage = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: spaAndMassage.url(options),
    method: 'get',
})

spaAndMassage.definition = {
    methods: ["get","head"],
    url: '/facilities/spa-and-massage',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::spaAndMassage
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
spaAndMassage.url = (options?: RouteQueryOptions) => {
    return spaAndMassage.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::spaAndMassage
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
spaAndMassage.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: spaAndMassage.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::spaAndMassage
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
spaAndMassage.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: spaAndMassage.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::spaAndMassage
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
    const spaAndMassageForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: spaAndMassage.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::spaAndMassage
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
        spaAndMassageForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: spaAndMassage.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::spaAndMassage
 * @see app/Http/Controllers/Hotel/HotelPageController.php:113
 * @route '/facilities/spa-and-massage'
 */
        spaAndMassageForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: spaAndMassage.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    spaAndMassage.form = spaAndMassageForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
export const destinations = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: destinations.url(options),
    method: 'get',
})

destinations.definition = {
    methods: ["get","head"],
    url: '/destinations',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
destinations.url = (options?: RouteQueryOptions) => {
    return destinations.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
destinations.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: destinations.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
destinations.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: destinations.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
    const destinationsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: destinations.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
        destinationsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: destinations.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::destinations
 * @see app/Http/Controllers/Hotel/HotelPageController.php:118
 * @route '/destinations'
 */
        destinationsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: destinations.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    destinations.form = destinationsForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
export const experiences = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: experiences.url(options),
    method: 'get',
})

experiences.definition = {
    methods: ["get","head"],
    url: '/experiences',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
experiences.url = (options?: RouteQueryOptions) => {
    return experiences.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
experiences.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: experiences.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
experiences.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: experiences.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
    const experiencesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: experiences.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
        experiencesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: experiences.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::experiences
 * @see app/Http/Controllers/Hotel/HotelPageController.php:203
 * @route '/experiences'
 */
        experiencesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: experiences.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    experiences.form = experiencesForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
export const reviews = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reviews.url(options),
    method: 'get',
})

reviews.definition = {
    methods: ["get","head"],
    url: '/reviews',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
reviews.url = (options?: RouteQueryOptions) => {
    return reviews.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
reviews.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reviews.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
reviews.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reviews.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
    const reviewsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reviews.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
        reviewsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reviews.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::reviews
 * @see app/Http/Controllers/Hotel/HotelPageController.php:208
 * @route '/reviews'
 */
        reviewsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reviews.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reviews.form = reviewsForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
export const about = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: about.url(options),
    method: 'get',
})

about.definition = {
    methods: ["get","head"],
    url: '/about',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
about.url = (options?: RouteQueryOptions) => {
    return about.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
about.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: about.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
about.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: about.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
    const aboutForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: about.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
        aboutForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: about.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::about
 * @see app/Http/Controllers/Hotel/HotelPageController.php:213
 * @route '/about'
 */
        aboutForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: about.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    about.form = aboutForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
export const contact = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: contact.url(options),
    method: 'get',
})

contact.definition = {
    methods: ["get","head"],
    url: '/contact',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
contact.url = (options?: RouteQueryOptions) => {
    return contact.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
contact.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: contact.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
contact.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: contact.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
    const contactForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: contact.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
        contactForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: contact.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::contact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:228
 * @route '/contact'
 */
        contactForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: contact.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    contact.form = contactForm
/**
* @see \App\Http\Controllers\Hotel\HotelPageController::storeContact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:235
 * @route '/contact'
 */
export const storeContact = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeContact.url(options),
    method: 'post',
})

storeContact.definition = {
    methods: ["post"],
    url: '/contact',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::storeContact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:235
 * @route '/contact'
 */
storeContact.url = (options?: RouteQueryOptions) => {
    return storeContact.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\HotelPageController::storeContact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:235
 * @route '/contact'
 */
storeContact.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeContact.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Hotel\HotelPageController::storeContact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:235
 * @route '/contact'
 */
    const storeContactForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeContact.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Hotel\HotelPageController::storeContact
 * @see app/Http/Controllers/Hotel/HotelPageController.php:235
 * @route '/contact'
 */
        storeContactForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeContact.url(options),
            method: 'post',
        })
    
    storeContact.form = storeContactForm
const HotelPageController = { suites, suiteDetail, mekongViewPool, gym, steamAndSauna, laundry, golf, spaAndMassage, destinations, experiences, reviews, about, contact, storeContact }

export default HotelPageController