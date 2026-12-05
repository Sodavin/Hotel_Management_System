import Hotel from './Hotel'
import Admin from './Admin'
import Settings from './Settings'
const Controllers = {
    Hotel: Object.assign(Hotel, Hotel),
Admin: Object.assign(Admin, Admin),
Settings: Object.assign(Settings, Settings),
}

export default Controllers