const Picture = ({Picture,Title}) => {
    return (
        <div>
                <img src={Picture} alt={Title} className="w-5/6 rounded-md border-2 border-primarySubcontent" />
        </div>
    )
}
export default Picture;