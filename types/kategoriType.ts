export interface KategoriList {
    data: Record<string, string>;
}

export interface KategoriHorizontalProps {
    kategoriList: KategoriList;
    onKategoriPress: (id: string, nama: string) => void;
}