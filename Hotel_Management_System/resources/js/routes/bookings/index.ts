import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\Hotel\BookingController::store
 * @see app/Http/Controllers/Hotel/BookingController.php:20
 * @route '/suites/{room}/book'
 */
export const store = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/suites/{room}/book',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Hotel\BookingController::store
 * @see app/Http/Controllers/Hotel/BookingController.php:20
 * @route '/suites/{room}/book'
 */
store.url = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{room}', parsedArgs.room.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\BookingController::store
 * @see app/Http/Controllers/Hotel/BookingController.php:20
 * @route '/suites/{room}/book'
 */
store.post = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Hotel\BookingController::store
 * @see app/Http/Controllers/Hotel/BookingController.php:20
 * @route '/suites/{room}/book'
 */
    const storeForm = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Hotel\BookingController::store
 * @see app/Http/Controllers/Hotel/BookingController.php:20
 * @route '/suites/{room}/book'
 */
        storeForm.post = (args: { room: number | { id: number } } | [room: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Hotel\BookingController::receipt
 * @see app/Http/Controllers/Hotel/BookingController.php:99
 * @route '/bookings/{booking}/receipt'
 */
export const receipt = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: receipt.url(args, options),
    method: 'get',
})

receipt.definition = {
    methods: ["get","head"],
    url: '/bookings/{booking}/receipt',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\BookingController::receipt
 * @see app/Http/Controllers/Hotel/BookingController.php:99
 * @route '/bookings/{booking}/receipt'
 */
receipt.url = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { booking: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { booking: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    booking: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        booking: typeof args.booking === 'object'
                ? args.booking.id
                : args.booking,
                }

    return receipt.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\BookingController::receipt
 * @see app/Http/Controllers/Hotel/BookingController.php:99
 * @route '/bookings/{booking}/receipt'
 */
receipt.get = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: receipt.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\BookingController::receipt
 * @see app/Http/Controllers/Hotel/BookingController.php:99
 * @route '/bookings/{booking}/receipt'
 */
receipt.head = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: receipt.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\BookingController::receipt
 * @see app/Http/Controllers/Hotel/BookingController.php:99
 * @route '/bookings/{booking}/receipt'
 */
    const receiptForm = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: receipt.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\BookingController::receipt
 * @see app/Http/Controllers/Hotel/BookingController.php:99
 * @route '/bookings/{booking}/receipt'
 */
        receiptForm.get = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: receipt.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\BookingController::receipt
 * @see app/Http/Controllers/Hotel/BookingController.php:99
 * @route '/bookings/{booking}/receipt'
 */
        receiptForm.head = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: receipt.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    receipt.form = receiptForm
/**
* @see \App\Http\Controllers\Hotel\UserBookingController::index
 * @see app/Http/Controllers/Hotel/UserBookingController.php:15
 * @route '/my-bookings'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/my-bookings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\UserBookingController::index
 * @see app/Http/Controllers/Hotel/UserBookingController.php:15
 * @route '/my-bookings'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\UserBookingController::index
 * @see app/Http/Controllers/Hotel/UserBookingController.php:15
 * @route '/my-bookings'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\UserBookingController::index
 * @see app/Http/Controllers/Hotel/UserBookingController.php:15
 * @route '/my-bookings'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\UserBookingController::index
 * @see app/Http/Controllers/Hotel/UserBookingController.php:15
 * @route '/my-bookings'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\UserBookingController::index
 * @see app/Http/Controllers/Hotel/UserBookingController.php:15
 * @route '/my-bookings'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\UserBookingController::index
 * @see app/Http/Controllers/Hotel/UserBookingController.php:15
 * @route '/my-bookings'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Hotel\UserBookingController::drawer
 * @see app/Http/Controllers/Hotel/UserBookingController.php:25
 * @route '/my-bookings/drawer'
 */
export const drawer = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: drawer.url(options),
    method: 'get',
})

drawer.definition = {
    methods: ["get","head"],
    url: '/my-bookings/drawer',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Hotel\UserBookingController::drawer
 * @see app/Http/Controllers/Hotel/UserBookingController.php:25
 * @route '/my-bookings/drawer'
 */
drawer.url = (options?: RouteQueryOptions) => {
    return drawer.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\UserBookingController::drawer
 * @see app/Http/Controllers/Hotel/UserBookingController.php:25
 * @route '/my-bookings/drawer'
 */
drawer.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: drawer.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Hotel\UserBookingController::drawer
 * @see app/Http/Controllers/Hotel/UserBookingController.php:25
 * @route '/my-bookings/drawer'
 */
drawer.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: drawer.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Hotel\UserBookingController::drawer
 * @see app/Http/Controllers/Hotel/UserBookingController.php:25
 * @route '/my-bookings/drawer'
 */
    const drawerForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: drawer.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Hotel\UserBookingController::drawer
 * @see app/Http/Controllers/Hotel/UserBookingController.php:25
 * @route '/my-bookings/drawer'
 */
        drawerForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: drawer.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Hotel\UserBookingController::drawer
 * @see app/Http/Controllers/Hotel/UserBookingController.php:25
 * @route '/my-bookings/drawer'
 */
        drawerForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: drawer.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    drawer.form = drawerForm
/**
* @see \App\Http\Controllers\Hotel\UserBookingController::cancel
 * @see app/Http/Controllers/Hotel/UserBookingController.php:80
 * @route '/my-bookings/{booking}/cancel'
 */
export const cancel = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cancel.url(args, options),
    method: 'patch',
})

cancel.definition = {
    methods: ["patch"],
    url: '/my-bookings/{booking}/cancel',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Hotel\UserBookingController::cancel
 * @see app/Http/Controllers/Hotel/UserBookingController.php:80
 * @route '/my-bookings/{booking}/cancel'
 */
cancel.url = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { booking: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { booking: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    booking: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        booking: typeof args.booking === 'object'
                ? args.booking.id
                : args.booking,
                }

    return cancel.definition.url
            .replace('{booking}', parsedArgs.booking.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Hotel\UserBookingController::cancel
 * @see app/Http/Controllers/Hotel/UserBookingController.php:80
 * @route '/my-bookings/{booking}/cancel'
 */
cancel.patch = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: cancel.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Hotel\UserBookingController::cancel
 * @see app/Http/Controllers/Hotel/UserBookingController.php:80
 * @route '/my-bookings/{booking}/cancel'
 */
    const cancelForm = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cancel.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Hotel\UserBookingController::cancel
 * @see app/Http/Controllers/Hotel/UserBookingController.php:80
 * @route '/my-bookings/{booking}/cancel'
 */
        cancelForm.patch = (args: { booking: number | { id: number } } | [booking: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cancel.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    cancel.form = cancelForm
const bookings = {
    store: Object.assign(store, store),
receipt: Object.assign(receipt, receipt),
index: Object.assign(index, index),
drawer: Object.assign(drawer, drawer),
cancel: Object.assign(cancel, cancel),
}

export default bookings