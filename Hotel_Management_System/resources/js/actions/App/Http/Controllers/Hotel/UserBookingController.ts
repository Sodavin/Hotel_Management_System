import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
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
const UserBookingController = { index, drawer, cancel }

export default UserBookingController